// The H2 practice papers. Written questions: t is the topic to revise, q the question, code or table what it refers to, s one line per mark.
LEVEL.paper = { mins: 180, time: '3 hours', about: 'Eight structured questions, each in several parts. Draw diagrams on paper and mark them with the scheme.' };
const PAPER = [
  { sec: 'Swimming times', t: 'modules', q: 'A swimming coach uses this function. Name **one** feature of the code that makes it easy to read.', code: 'def total_time(lap_times):\n    # adds up the time for every lap, in seconds\n    total = 0\n    for lap in range(len(lap_times)):\n        total = total + lap_times[lap]\n    return total', s: ['One feature, such as the comment, a meaningful name, or indentation that shows the structure.'] },
  { t: 'modules', q: 'Rewrite the body of `total_time` so that it uses a **while** loop. Do not use `sum()`.', s: ['Sets total and an index to 0 before the loop.', 'Uses a correct condition, such as lap < len(lap_times).', 'Adds the time of the current lap to total.', 'Increases the index inside the loop, and returns total after it.'] },
  { t: 'modules', q: 'The variable `total` is local. Give **two** advantages of a local variable over a global one.', s: ['Other parts of the program cannot change it by accident.', 'A second advantage: the function can be reused or tested by itself, the name can be used again elsewhere, or the memory is released when the function ends.'] },
  { t: 'recursion', q: 'A swimmer can finish a pool of n metres with strokes of 1 metre or 2 metres. This function counts the possible ways.\nDraw the tree of calls for `ways(4)`, and state the value that it returns.', code: 'def ways(n):\n    if n <= 1:\n        return 1\n    return ways(n - 1) + ways(n - 2)', s: ['ways(4) calls ways(3) and ways(2).', 'ways(3) calls ways(2) and ways(1).', 'Each ways(2) calls ways(1) and ways(0), which return 1.', 'The returned value is 5.'] },
  { t: 'recursion', q: 'State the purpose of the line `if n <= 1:`, and explain why `ways(40)` is slow.', s: ['It is the base case, which stops the recursion.', 'The same values are worked out many times, because each call makes two more.'] },
  { t: 'recursion', q: 'Suggest how the function could be changed so that `ways(40)` is fast.', s: ['Store each result the first time it is worked out and look it up afterwards, or build the values up from 0 with a loop.'] },

  { sec: 'Trams at the zoo', t: 'stacks', q: 'Trams wait in a circular queue stored in an array with 5 spaces, numbered 0 to 4. The variable `head` is the index of the first tram, `tail` is the index where the next tram will go, and `count` is the number of trams.\nAt first, index 3 holds tram 4, index 4 holds tram 7, head = 3, tail = 0 and count = 2. Show the queue after each step:\n(a) tram 9 joins\n(b) one tram leaves\n(c) tram 2 joins', s: ['(a) Tram 9 is at index 0, tail = 1 and count = 3.', '(b) Tram 4 leaves.', '(b) head = 4 and count = 2.', '(c) Tram 2 is at index 1, tail = 2 and count = 3.'] },
  { t: 'stacks', q: 'Write pseudocode or Python for the operation that adds a tram to this queue.', s: ['Checks whether count is 5, and reports that the queue is full.', 'Stores the tram at index tail.', 'Moves tail with (tail + 1) MOD 5, so that it returns to 0.', 'Adds 1 to count.'] },
  { t: 'trees', q: 'The zoo stores animal numbers in a binary search tree. The values 50, 30, 70, 60, 80 and 65 are inserted in this order. Draw the tree.', s: ['50 is the root, with 30 on its left and 70 on its right.', '60 is the left child of 70, and 80 is its right child.', '65 is the right child of 60.'] },
  { t: 'trees', q: 'Explain **one** advantage of this tree over a linked list when the zoo searches for an animal.', s: ['Each comparison leaves out a whole subtree, so a balanced tree needs O(log n) comparisons.', 'A linked list must be followed from the start, which needs O(n) comparisons.'] },

  { sec: 'Planetarium shows', t: 'objects', q: 'A planetarium has two kinds of show. Every show has a title and a length in minutes, and can work out its ticket price. A **dome film** also has an age rating. A **live talk** also has a speaker, and works out its price in a different way.\nDraw a class diagram. Include attributes and methods, and show which are private and which are public.', s: ['A parent class, such as Show, with a title and a length.', 'A public method for the price in the parent class.', 'DomeFilm and LiveTalk as child classes, with inheritance arrows that point to Show.', 'An age rating in DomeFilm only, and a speaker in LiveTalk only.', 'A price method in LiveTalk that replaces the one in Show.', 'Attributes marked as private (−), and methods marked as public (+).'] },
  { t: 'objects', q: 'Write the constructor of `LiveTalk` in Python. It should use the constructor of its parent class.', s: ['Defines __init__ with self, title, minutes and speaker.', 'Calls super().__init__(title, minutes), and then stores the speaker.'] },
  { t: 'objects', q: 'A program goes through a list of shows of both kinds and calls `price()` on each. Name this feature of object-oriented programming, and explain why it helps when a third kind of show is added.', s: ['Polymorphism.', 'The loop does not change, because the new class brings its own version of price().'] },
  { t: 'objects', q: 'The length of a show can be changed only through the method `set_minutes()`. Give **two** reasons for this.', s: ['The method can reject values that make no sense, such as a negative length.', 'The way the data is stored can change later without changing the code that uses the class.'] },

  { sec: 'Canoe club bookings', t: 'design', q: 'A canoe club stores all of its bookings in one table. One booking can include several canoes. A member can make many bookings.\nDraw an entity-relationship diagram for a design in third normal form.', table: [['BookingNo', 'Date', 'MemberID', 'MemberName', 'Phone', 'BoatID', 'BoatType', 'Seats'], ['701', '2027-03-06', 'M12', 'Suria', '9000 0011', 'B3', 'Kayak', '1'], ['701', '2027-03-06', 'M12', 'Suria', '9000 0011', 'B8', 'Canoe', '2'], ['702', '2027-03-07', 'M05', 'Wen Jie', '9000 0012', 'B3', 'Kayak', '1']], s: ['Entities for members, bookings and boats.', 'One member to many bookings.', 'A fourth entity that links bookings and boats.', 'One-to-many relationships from Booking and from Boat to the linking entity.'] },
  { t: 'design', q: 'Write the table descriptions in the form Table(Key, Attribute). Show each primary key and foreign key. Boats of the same type can have different numbers of seats.', s: ['Member(MemberID, MemberName, Phone), with the primary key MemberID.', 'Booking(BookingNo, Date, MemberID), with the primary key BookingNo.', 'MemberID in Booking is a foreign key.', 'Boat(BoatID, BoatType, Seats), with the primary key BoatID.', 'A linking table with BookingNo and BoatID, which together form its primary key.', 'BookingNo and BoatID in the linking table are also foreign keys.'] },
  { t: 'design', q: 'Explain **one** problem that could occur in the original table when Suria changes her phone number.', s: ['The number is stored in several rows, and all of them must be changed.', 'If one row is missed, the data is inconsistent (an update anomaly).'] },
  { t: 'databases', q: 'Using your design, write an SQL query that shows the name and phone number of every member who has **never** made a booking.', s: ['Selects MemberName and Phone from Member.', 'Uses a LEFT JOIN to Booking, or a subquery with NOT IN or NOT EXISTS.', 'Matches the tables on MemberID.', 'Keeps only members with no match, for example WHERE Booking.BookingNo IS NULL.'] },
  { t: 'checking', q: 'Suggest a suitable validation check for each of these: the phone number, the date of a new booking, and the number of seats.', s: ['Phone: a format or length check, such as 8 digits.', 'Date: a check that the date exists and is not in the past.', 'Seats: a range check, such as a whole number from 1 to 3.'] },

  { sec: 'Weather balloon', t: 'bits', q: 'A weather balloon sends the reading 2AF in hexadecimal. Convert it to denary, and show your working.', s: ['2 × 256 + 10 × 16 + 15', '687'] },
  { t: 'bits', q: 'Give **two** reasons why engineers write such readings in hexadecimal and not in binary.', s: ['It is shorter and easier to read, so there are fewer copying mistakes.', 'Each hexadecimal digit stands for exactly 4 bits, so it is easy to convert.'] },
  { t: 'sorting', q: 'The readings 14, 9, 21, 6 and 17 are sorted into ascending order with an insertion sort. Write the list after each of the four passes.', s: ['9, 14, 21, 6, 17', '9, 14, 21, 6, 17 (no change, because 21 is already in place)', '6, 9, 14, 21, 17', '6, 9, 14, 17, 21'] },
  { t: 'sorting', q: 'New readings arrive one at a time and are almost in order. Explain why insertion sort is a good choice here, and state its worst-case time.', s: ['Few items need to move, so it takes close to O(n) time on a list that is nearly sorted.', 'The worst case is O(n²), for example on a list in reverse order.'] },

  { sec: 'A nurse by video', t: 'internet', q: 'Residents of a small island see a nurse through a video website. Describe how the Domain Name System finds the website when a resident types its address.', s: ['The computer asks a DNS server (resolver) for the domain name, unless the answer is already in its cache.', 'If that server does not know, it asks other DNS servers, such as those for the top-level domain and the site.', 'The IP address is returned, and the browser connects to it.'] },
  { t: 'internet', q: 'Explain why both ends of the call must use the same protocols.', s: ['A protocol is a set of agreed rules for sending data.', 'It fixes details such as the format, order and error handling, so that each side can understand the other.'] },
  { t: 'internet', q: 'Outline how packet switching carries the video from the island to the nurse.', s: ['The data is split into packets.', 'Each packet has a header with details such as the addresses and a sequence number.', 'Routers send each packet on separately, and packets may take different routes.', 'The receiver puts the packets in order, and lost packets may be sent again or skipped.'] },
  { t: 'security', q: 'Give **two** events that could make the service unavailable. For each, suggest a protection.', s: ['One event with a protection, such as a denial-of-service attack, with traffic filtering.', 'A second event with a protection, such as a power or hardware failure, with a backup server or supply.'] },
  { t: 'security', q: 'The website uses asymmetric encryption at the start of a call and symmetric encryption for the video. Explain why.', s: ['With asymmetric encryption, the two sides can agree on a key without sending a secret in the open.', 'The private key never leaves its owner, so a listener cannot work out the agreed key.', 'Symmetric encryption is much faster, so it suits a large amount of video.'] },
  { t: 'security', q: 'The nurse sends a prescription with a digital signature. Explain how the pharmacy uses it to check that the prescription has not been changed.', s: ['The nurse makes a hash of the prescription and signs it with the nurse\'s private key.', 'The pharmacy checks the signature with the nurse\'s public key.', 'The pharmacy makes its own hash of the prescription. If the two match, nothing has changed.'] },

  { sec: 'A choir\'s ticket page', t: 'web', q: 'A choir\'s website runs this line when a visitor searches for a concert. The variable `name` comes straight from the visitor.\nName the weakness, explain what a visitor could do, and write a safer version of the line.', code: 'db.execute("SELECT * FROM concerts WHERE name = \'" + name + "\'")', s: ['SQL injection.', 'The visitor can type SQL that changes the meaning of the query, for example to read or delete other data.', 'Uses a parameter: db.execute("SELECT * FROM concerts WHERE name = ?", (name,))'] },
  { t: 'security', q: 'Staff sign in with a password and a code from their phone. Explain how an attacker could still get in by tricking a member of staff.', s: ['The attacker makes a false sign-in page, or calls and pretends to be from the support team.', 'The member of staff gives both the password and the code, and the attacker uses them at once.'] },
  { t: 'ethics', q: 'A volunteer copies the email addresses of ticket buyers and sends them advertisements for a friend\'s shop. Identify the Singapore law that applies, and explain why.', s: ['The Personal Data Protection Act (PDPA).', 'The buyers gave their addresses for tickets, and did not consent to this use.'] },

  { sec: 'Lettuce on the roof', t: 'learning', q: 'A rooftop farm trains a model on photos of lettuce that a farmer has labelled "healthy" or "ill". State whether this is supervised or unsupervised learning, with a reason.', s: ['Supervised, because the training data has labels.'] },
  { t: 'learning', q: 'Each leaf is described by two measurements. Use the k-nearest neighbours method with **k = 3** to classify a new leaf at (4, 3). Show the distances.', table: [['Leaf', 'Position', 'Label'], ['A', '(4, 4)', 'Healthy'], ['B', '(6, 3)', 'Ill'], ['C', '(5, 5)', 'Ill'], ['D', '(1, 3)', 'Healthy'], ['E', '(8, 8)', 'Healthy']], s: ['Distances: A 1, B 2, C √5 (about 2.24), D 3 and E √41 (about 6.4).', 'The three nearest are A, B and C.', 'Two of the three are ill, so the new leaf is classified as ill.'] },
  { t: 'learning', q: 'Explain why some of the labelled photos should be kept out of the training.', s: ['They are used to test the model on data that it has not seen.', 'A test on the training data would make the model look better than it is, and would hide overfitting.'] },
  { t: 'learning', q: 'Only 4 of the 200 photos show ill leaves. A model that always answers "healthy" is 98% accurate. Explain why accuracy is misleading here, and suggest an improvement.', s: ['The model never finds an ill leaf, which is the reason for building it.', 'Collect more photos of ill leaves, or measure how many of the ill leaves are found (recall).'] },
];

// The practical paper: js/exam.js marks each part when the learner finishes.
const PRACTICAL = {
  mins: 180,
  about: 'Four tasks: a binary search tree, algorithms, machine learning, and a database with web pages.',
  extra: 'The real paper is done in JupyterLab, with SQLite and Flask on your computer. Here, Python runs in the browser and a function stands in for the Flask route. The tests mark what your code does, so ask a teacher to read it as well. Task 3 downloads about 25 MB the first time. All the data was made up. This paper was written for this site and is not from an exam board.',
  style: ['Every name says what it holds or does.', 'Comments explain the parts that are hard to follow, and nothing obvious.', 'Indentation and spacing are the same throughout.', 'No piece of code is copied where a function or a loop would do.', 'Functions return their results, and use parameters and not global variables.', 'Nothing is left over: no unused variables and no old code in comments.'],
  tasks: [
    { title: 'Task 1: Seahorse sightings', intro: 'Divers at a marine park record tagged seahorses. Each record has a tag number, the name of the site and the depth in metres. You will store the records in a binary search tree, ordered by tag number.', parts: [
      { id: 'tree', use: 'python', title: 'Build the tree', todo: [
        '**Task 1.1 [4]** Write a class `Node`. Its constructor takes `tag`, `site` and `depth` and stores them in attributes with the same names. The attributes `left` and `right` start as `None`.',
        '**Task 1.2 [7]** Write a class `SightingTree`. Its attribute `root` starts as `None`. The method `insert(tag, site, depth)` adds a node: smaller tags go to the left and larger tags to the right. If the tag is already in the tree, update its site and depth, and do not add a node.',
        '**Task 1.3 [4]** Add the method `in_order()`. It returns a list of all the tags in ascending order. Do not use `sort` or `sorted`.',
        '**Task 1.4 [5]** Add the method `search(tag)`. It returns the node with that tag, or `None`. It must follow only one path down the tree.',
        '**Task 1.5 [5]** Write a function `load(filename)`. It reads a text file with one record in each line, such as `412,North Reef,6`. It returns a `SightingTree`. Tags and depths are whole numbers. Skip any empty line.',
      ], d: { files: { 'sightings.txt': '412,North Reef,6\n233,Jetty,3\n587,Lagoon,2\n301,North Reef,8\n\n149,Jetty,4\n633,South Wall,11\n233,Lagoon,2\n520,South Wall,9\n' }, starter: '# Task 1.1\n\n\n# Task 1.2, 1.3 and 1.4\n\n\n# Task 1.5\n\n\n# Try your code here, for example:\n# tree = load("sightings.txt")\n# print(tree.in_order())\n', helpers: `
def _tree(tags):
    t = SightingTree()
    for k in tags:
        t.insert(k, "S" + str(k), k % 10)
    return t
def _count(n):
    return 0 if n is None else 1 + _count(n.left) + _count(n.right)
def _path():
    # every node looked at must be on the one path from the root
    t = _tree([50, 30, 70, 20, 40, 60, 80])
    t.root.left = None
    return t.search(60).tag == 60 and t.search(30) is None and t.search(65) is None
def _loaded(text):
    with open("_t.txt", "w") as f:
        f.write(text)
    return load("_t.txt")
def _twice():
    t = _tree([5, 3, 8])
    t.insert(3, "New", 99)
    return t
` }, marks: [
        ['1.1 `Node` stores the tag, site and depth', 2, '(lambda n: (n.tag, n.site, n.depth) == (7, "Bay", 2))(Node(7, "Bay", 2))'],
        ['1.1 `left` and `right` start as `None`', 2, '(lambda n: n.left is None and n.right is None)(Node(7, "Bay", 2))'],
        ['1.2 A new tree is empty, and the first record becomes the root', 1, 'SightingTree().root is None and _tree([5]).root.tag == 5'],
        ['1.2 Smaller tags go left and larger tags go right', 2, '(lambda r: r.left.tag == 3 and r.right.tag == 8)(_tree([5, 3, 8]).root)'],
        ['1.2 Records are placed correctly at every level', 2, '(lambda r: r.left.right.tag == 40 and r.right.left.tag == 60 and r.right.left.right.tag == 65 and _count(r) == 7)(_tree([50, 30, 70, 40, 60, 65, 20]).root)'],
        ['1.2 A repeated tag updates the record and adds no node', 2, '(lambda t: _count(t.root) == 3 and t.root.left.site == "New" and t.root.left.depth == 99)(_twice())'],
        ['1.3 `in_order` returns the tags in ascending order', 3, '_tree([50, 30, 70, 40, 60, 65, 20]).in_order() == [20, 30, 40, 50, 60, 65, 70] and "sorted(" not in CODE and ".sort(" not in CODE'],
        ['1.3 An empty tree gives an empty list', 1, 'SightingTree().in_order() == []'],
        ['1.4 `search` finds a record', 2, '_tree([50, 30, 70, 40]).search(40).site == "S40" and _tree([5]).search(5).tag == 5'],
        ['1.4 `search` returns `None` if the tag is not there', 1, '_tree([5, 3]).search(9) is None and _tree([5, 3]).search(5).tag == 5 and SightingTree().search(1) is None'],
        ['1.4 `search` follows only one path', 2, '_path()'],
        ['1.5 `load` reads every record, and skips empty lines', 2, '_count(_loaded("5,Bay,2\\n\\n3,Reef Two,4\\n8,Wall,6\\n").root) == 3'],
        ['1.5 Tags and depths are whole numbers', 2, '(lambda r: r.tag == 10 and r.depth == 2 and r.left.tag == 9)(_loaded("10,Bay,2\\n9,Reef,4").root)'],
        ['1.5 The site is stored correctly', 1, '_loaded("10,South Wall,2\\n").search(10).site == "South Wall"'],
      ], answer: `# Task 1.1
class Node:
    def __init__(self, tag, site, depth):
        self.tag = tag
        self.site = site
        self.depth = depth
        self.left = None
        self.right = None


# Task 1.2, 1.3 and 1.4
class SightingTree:
    def __init__(self):
        self.root = None

    def insert(self, tag, site, depth):
        if self.root is None:
            self.root = Node(tag, site, depth)
            return
        current = self.root
        while current.tag != tag:
            if tag < current.tag:
                if current.left is None:
                    current.left = Node(tag, site, depth)
                current = current.left
            else:
                if current.right is None:
                    current.right = Node(tag, site, depth)
                current = current.right
        # a repeated tag reaches here with new details
        current.site = site
        current.depth = depth

    def in_order(self):
        tags = []

        def visit(node):
            if node is not None:
                visit(node.left)
                tags.append(node.tag)
                visit(node.right)

        visit(self.root)
        return tags

    def search(self, tag):
        current = self.root
        while current is not None and current.tag != tag:
            if tag < current.tag:
                current = current.left
            else:
                current = current.right
        return current


# Task 1.5
def load(filename):
    tree = SightingTree()
    with open(filename) as file:
        for line in file:
            line = line.strip()
            if line != "":
                tag, site, depth = line.split(",")
                tree.insert(int(tag), site, int(depth))
    return tree


tree = load("sightings.txt")
print(tree.in_order())
print(tree.search(233).site)
` },
    ] },
    { title: 'Task 2: Sailing results', intro: 'Boats of different designs race together. Each boat has a handicap number, so that a slower design can still win. The result depends on the corrected time.', parts: [
      { id: 'race', use: 'python', title: 'Check, correct and sort', todo: [
        '**Task 2.1 [5]** Write `valid(sail)`. A sail number has three capital letters, one space, and then 1 to 4 digits that do not begin with 0, such as `SGP 107`. Return `True` or `False`.',
        '**Task 2.2 [3]** Write `corrected(seconds, handicap)`. It returns seconds × 1000 ÷ handicap, rounded to 1 decimal place. If the handicap is 0 or less, raise a `ValueError`.',
        '**Task 2.3 [8]** Write `merge_sort(boats)`. Each item is a list with a sail number and a corrected time, such as `["SGP 107", 3512.4]`. Return a **new** list in ascending order of time. Boats with equal times must stay in their original order. Do not use `sort` or `sorted`.',
        '**Task 2.4 [4]** Write `faster(boats, time)`. The list is already sorted by time. Use a **binary search** to return the number of boats with a time less than `time`.',
      ], d: { starter: '# Task 2.1\ndef valid(sail):\n    return True\n\n\n# Task 2.2\ndef corrected(seconds, handicap):\n    return 0\n\n\n# Task 2.3\ndef merge_sort(boats):\n    return boats\n\n\n# Task 2.4\ndef faster(boats, time):\n    return 0\n\n\nboats = [["SGP 107", 3512.4], ["MAS 21", 3390.0], ["SGP 8", 3512.4], ["THA 340", 3475.2]]\nprint(merge_sort(boats))\n', helpers: `
def _raises():
    n = 0
    for h in (0, -5):
        try:
            corrected(100, h)
        except ValueError:
            n = n + 1
    return n == 2 and corrected(100, 1000) == 100
def _kept():
    b = [["A", 3], ["B", 1], ["C", 2]]
    r = merge_sort(b)
    return b == [["A", 3], ["B", 1], ["C", 2]] and [x[0] for x in r] == ["B", "C", "A"]
class _Seen(list):
    looks = 0
    def __getitem__(self, i):
        if isinstance(i, slice):
            _Seen.looks = _Seen.looks + len(range(*i.indices(len(self))))
        else:
            _Seen.looks = _Seen.looks + 1
        return list.__getitem__(self, i)
    def __iter__(self):
        for i in range(len(self)):
            yield self[i]
def _few():
    b = _Seen([["S", k] for k in range(1000)])
    _Seen.looks = 0
    return faster(b, 700) == 700 and _Seen.looks <= 60
def _own():
    return "sorted(" not in CODE and ".sort(" not in CODE
` }, marks: [
        ['2.1 Accepts correct sail numbers', 1, 'valid("SGP 107") == True and valid("MAS 2") == True and valid("THA 3400") == True and valid("SGP") == False'],
        ['2.1 Rejects letters that are not three capitals', 1, 'valid("SGP 107") == True and valid("SgP 107") == False and valid("SG 107") == False and valid("S1P 107") == False'],
        ['2.1 Rejects a missing space or missing digits', 1, 'valid("SGP 107") == True and valid("SGP107") == False and valid("SGP-107") == False and valid("SGP ") == False and valid("") == False'],
        ['2.1 Rejects more than 4 digits, or anything that is not a digit', 1, 'valid("SGP 107") == True and valid("SGP 12345") == False and valid("SGP 1A") == False'],
        ['2.1 Rejects digits that begin with 0', 1, 'valid("SGP 107") == True and valid("SGP 0") == False and valid("SGP 012") == False'],
        ['2.2 Works out the corrected time to 1 decimal place', 2, 'corrected(3600, 1025) == 3512.2 and corrected(100, 800) == 125'],
        ['2.2 Raises a `ValueError` if the handicap is 0 or less', 1, '_raises()'],
        ['2.3 Sorts a list by time', 3, '_own() and [x[1] for x in merge_sort([["A", 5], ["B", 2], ["C", 9], ["D", 1], ["E", 7]])] == [1, 2, 5, 7, 9]'],
        ['2.3 Works for an empty list and for one boat', 1, '_own() and merge_sort([]) == [] and merge_sort([["A", 5]]) == [["A", 5]] and [x[1] for x in merge_sort([["A", 5], ["B", 2]])] == [2, 5]'],
        ['2.3 Keeps boats with equal times in their original order', 2, '_own() and [x[0] for x in merge_sort([["A", 5], ["B", 2], ["C", 5], ["D", 2], ["E", 5]])] == ["B", "D", "A", "C", "E"]'],
        ['2.3 Returns a new list and leaves the original as it was', 2, '_own() and _kept()'],
        ['2.4 Counts the faster boats, including when times are equal', 2, 'faster([["A", 2], ["B", 5], ["C", 5], ["D", 9]], 5) == 1 and faster([["A", 2], ["B", 5]], 1) == 0 and faster([["A", 2], ["B", 5]], 9) == 2 and faster([], 5) == 0'],
        ['2.4 Uses a binary search, so it looks at few of the boats', 2, '_few()'],
      ], answer: `# Task 2.1
def valid(sail):
    if len(sail) < 5 or len(sail) > 8:
        return False
    letters = sail[0:3]
    number = sail[4:]
    if not letters.isalpha() or not letters.isupper():
        return False
    if sail[3] != " ":
        return False
    return number.isdigit() and number[0] != "0"


# Task 2.2
def corrected(seconds, handicap):
    if handicap <= 0:
        raise ValueError("The handicap must be greater than 0")
    return round(seconds * 1000 / handicap, 1)


# Task 2.3
def merge_sort(boats):
    if len(boats) <= 1:
        return boats[:]
    middle = len(boats) // 2
    left = merge_sort(boats[:middle])
    right = merge_sort(boats[middle:])
    result = []
    i = 0
    j = 0
    while i < len(left) and j < len(right):
        # <= takes the left item first when the times are equal
        if left[i][1] <= right[j][1]:
            result.append(left[i])
            i = i + 1
        else:
            result.append(right[j])
            j = j + 1
    return result + left[i:] + right[j:]


# Task 2.4
def faster(boats, time):
    low = 0
    high = len(boats)
    while low < high:
        middle = (low + high) // 2
        if boats[middle][1] < time:
            low = middle + 1
        else:
            high = middle
    return low


boats = [["SGP 107", 3512.4], ["MAS 21", 3390.0], ["SGP 8", 3512.4], ["THA 340", 3475.2]]
print(merge_sort(boats))
` },
    ] },
    { title: 'Task 3: Name the mangrove', intro: 'Three kinds of mangrove tree grow beside a boardwalk. Volunteers measured the length and width of 36 leaves, in centimetres. You will train a k-nearest neighbours model that names the tree from a leaf.', parts: [
      { id: 'leaf', use: 'python', title: 'Train and test the model', todo: [
        '**Task 3.1 [7]** Each line of `leaves.txt` holds a length, a width and a name, such as `8.7,5.9,Sonneratia`. Read the file into two NumPy arrays: `X`, with one row for each leaf and two columns of numbers, and `y`, with the names.',
        '**Task 3.2 [3]** Use the first 24 leaves for training and the rest for testing. Name the arrays `X_train`, `y_train`, `X_test` and `y_test`.',
        '**Task 3.3 [4]** Create a `KNeighborsClassifier` named `model` with 3 neighbours, and train it with the training data only.',
        '**Task 3.4 [3]** Store the accuracy on the **test** data in `accuracy`, and print it.',
        '**Task 3.5 [4]** A new leaf is 8.4 cm long and 4.3 cm wide. Store the name that the model predicts in `guess`, as a string. Store the probability of that name in `chance`. Print both.',
      ], d: { secs: 60, wait: 180, files: { 'leaves.txt': '8.7,5.9,Sonneratia\n7.8,5.5,Sonneratia\n6.6,3.6,Avicennia\n8.4,5.1,Sonneratia\n12.1,5.4,Rhizophora\n8.3,3.1,Avicennia\n7.3,3.2,Avicennia\n10.3,5.9,Rhizophora\n13.2,5.9,Rhizophora\n13.2,5.5,Rhizophora\n10.4,5.5,Rhizophora\n13.4,5.2,Rhizophora\n7.7,2.5,Avicennia\n9.1,2.8,Avicennia\n6.6,6.4,Sonneratia\n8.4,2.3,Avicennia\n13.6,6.1,Rhizophora\n8.1,5.8,Sonneratia\n8.0,4.6,Sonneratia\n8.3,3.2,Avicennia\n7.4,6.0,Sonneratia\n8.5,3.5,Avicennia\n13.4,5.7,Rhizophora\n11.6,5.2,Rhizophora\n7.2,5.5,Sonneratia\n6.2,5.0,Sonneratia\n7.7,5.5,Sonneratia\n9.7,5.2,Sonneratia\n14.8,5.8,Rhizophora\n14.1,5.4,Rhizophora\n6.3,2.5,Avicennia\n7.6,3.2,Avicennia\n7.4,3.4,Avicennia\n5.6,5.5,Sonneratia\n13.1,5.5,Rhizophora\n7.5,2.8,Avicennia\n' }, starter: 'import numpy as np\nfrom sklearn.neighbors import KNeighborsClassifier\n\n# Task 3.1\n\n\n# Task 3.2\n\n\n# Task 3.3\n\n\n# Task 3.4\n\n\n# Task 3.5\n\n', helpers: '\nimport numpy as _np\n' }, marks: [
        ['3.1 `X` is a NumPy array with 36 rows and 2 columns', 3, 'isinstance(X, _np.ndarray) and X.shape == (36, 2)'],
        ['3.1 The measurements are numbers, in the correct order', 2, 'abs(float(X[0][0]) - 8.7) < 1e-9 and abs(float(X[35][1]) - 2.8) < 1e-9 and X.dtype.kind == "f"'],
        ['3.1 `y` is a NumPy array of the 36 names', 2, 'isinstance(y, _np.ndarray) and y.shape == (36,) and str(y[0]) == "Sonneratia" and str(y[35]) == "Avicennia"'],
        ['3.2 The first 24 leaves are for training', 2, 'len(X_train) == 24 and len(y_train) == 24 and abs(float(X_train[23][0]) - 11.6) < 1e-9 and str(y_train[23]) == "Rhizophora"'],
        ['3.2 The other 12 leaves are for testing', 1, 'len(X_test) == 12 and len(y_test) == 12 and abs(float(X_test[0][0]) - 7.2) < 1e-9'],
        ['3.3 `model` uses 3 neighbours', 2, 'model.n_neighbors == 3'],
        ['3.3 The model was trained with the training data only', 2, 'model.n_samples_fit_ == 24 and str(model.predict([[13.0, 5.5]])[0]) == "Rhizophora"'],
        ['3.4 `accuracy` was measured on the test data', 3, 'abs(float(accuracy) - 11 / 12) < 0.001'],
        ['3.5 `guess` names the tree for the new leaf', 2, 'str(guess) == "Sonneratia" and isinstance(guess, str)'],
        ['3.5 `chance` is the probability of that name', 2, 'abs(float(chance) - 2 / 3) < 0.001'],
      ], answer: `import numpy as np
from sklearn.neighbors import KNeighborsClassifier

# Task 3.1
sizes = []
names = []
with open("leaves.txt") as file:
    for line in file:
        length, width, name = line.strip().split(",")
        sizes.append([float(length), float(width)])
        names.append(name)
X = np.array(sizes)
y = np.array(names)

# Task 3.2
X_train = X[:24]
y_train = y[:24]
X_test = X[24:]
y_test = y[24:]

# Task 3.3
model = KNeighborsClassifier(n_neighbors=3)
model.fit(X_train, y_train)

# Task 3.4
accuracy = model.score(X_test, y_test)
print(accuracy)

# Task 3.5
new_leaf = [[8.4, 4.3]]
guess = str(model.predict(new_leaf)[0])
chance = max(model.predict_proba(new_leaf)[0])
print(guess, chance)
` },
    ] },
    { title: 'Task 4: Borrow a wheelchair', intro: 'A community centre lends wheelchairs, walking frames and hospital beds to families who need them for a short time. The centre wants a small database and web pages to search it.', parts: [
      { id: 'loans', use: 'python', title: 'The database and the results page', todo: [
        '**Task 4.1 [6]** Write `create(con)`. It receives an open sqlite3 connection and creates two tables. `items` has `item_id` (whole number, primary key), `name` and `kind`. `loans` has `loan_id` (whole number, primary key), `item_id` (a foreign key to `items`), `borrower` and `days` (whole number).',
        '**Task 4.2 [5]** Write `load(con)`. It inserts every record from `items.txt` and `loans.txt` into the tables. Use `?` parameters.',
        '**Task 4.3 [6]** Write `usage(con, kind)`. For every item of that kind, return its name and the total number of days it was borrowed, as a list of tuples with the largest total first. An item that was never borrowed has a total of 0.',
        '**Task 4.4 [6]** Write `results(con, kind)`, which returns a web page as a string. The page has an `<h1>` that contains the kind, and one `<li>` for each item with its name and total. If there are no items, it shows the words "No items found". The kind comes from a visitor, so make it safe with `html.escape`.',
      ], d: { files: { 'items.txt': '1,Folding wheelchair,Wheelchair\n2,Children\'s wheelchair,Wheelchair\n3,Light walking frame,Walking frame\n4,Walking frame with seat,Walking frame\n5,Electric bed,Hospital bed\n6,Wide wheelchair,Wheelchair\n', 'loans.txt': '1,1,Mdm Goh,14\n2,3,Mr Rajan,30\n3,1,Mr Yusof,21\n4,6,Ms Pereira,60\n5,4,Mdm Goh,7\n6,5,Mr Teo,28\n' }, starter: 'import html\nimport sqlite3\n\n\n# Task 4.1\ndef create(con):\n    pass\n\n\n# Task 4.2\ndef load(con):\n    pass\n\n\n# Task 4.3\ndef usage(con, kind):\n    return []\n\n\n# Task 4.4\ndef results(con, kind):\n    return ""\n\n\ncon = sqlite3.connect(":memory:")\ncreate(con)\nload(con)\nprint(usage(con, "Wheelchair"))\nprint(results(con, "Wheelchair"))\n', helpers: `
import sqlite3 as _sq
def _new():
    c = _sq.connect(":memory:")
    create(c)
    return c
def _cols(t):
    return {r[1]: (r[2].upper(), r[5]) for r in _new().execute("PRAGMA table_info(" + t + ")")}
def _full():
    c = _sq.connect(":memory:")
    c.execute("CREATE TABLE items (item_id INTEGER PRIMARY KEY, name TEXT, kind TEXT)")
    c.execute("CREATE TABLE loans (loan_id INTEGER PRIMARY KEY, item_id INTEGER, borrower TEXT, days INTEGER)")
    return c
def _loaded():
    c = _full()
    load(c)
    return c
def _made():
    c = _full()
    c.executemany("INSERT INTO items VALUES (?, ?, ?)", [(1, "Alpha", "Ramp"), (2, "Beta", "Ramp"), (3, "Gamma", "Bed"), (4, "Delta", "Ramp")])
    c.executemany("INSERT INTO loans VALUES (?, ?, ?, ?)", [(1, 1, "P", 5), (2, 2, "Q", 9), (3, 1, "R", 8), (4, 3, "S", 40)])
    return c
def _u(kind):
    return [tuple(r) for r in usage(_made(), kind)]
def _page(kind):
    return results(_made(), kind)
def _head(p):
    p = p.lower()
    return p[p.index("<h1"):p.index("</h1>")]
` }, marks: [
        ['4.1 Creates both tables with the correct columns', 2, 'set(_cols("items")) == {"item_id", "name", "kind"} and set(_cols("loans")) == {"loan_id", "item_id", "borrower", "days"}'],
        ['4.1 Both tables have a primary key of whole numbers', 2, '_cols("items")["item_id"][1] == 1 and _cols("loans")["loan_id"][1] == 1 and "INT" in _cols("items")["item_id"][0] and "INT" in _cols("loans")["loan_id"][0]'],
        ['4.1 `item_id` in `loans` is a foreign key to `items`', 2, '[(r[2].lower(), r[3].lower()) for r in _new().execute("PRAGMA foreign_key_list(loans)")] == [("items", "item_id")]'],
        ['4.2 Inserts the 6 items', 2, '_loaded().execute("SELECT name, kind FROM items ORDER BY item_id").fetchall()[1] == ("Children\'s wheelchair", "Wheelchair") and _loaded().execute("SELECT COUNT(*) FROM items").fetchone()[0] == 6'],
        ['4.2 Inserts the 6 loans, with days as whole numbers', 2, '_loaded().execute("SELECT COUNT(*), SUM(days) FROM loans").fetchone() == (6, 160)'],
        ['4.2 Uses `?` parameters', 1, '"?" in CODE and _loaded().execute("SELECT COUNT(*) FROM items").fetchone()[0] == 6'],
        ['4.3 Adds up the days for each item of the kind', 2, 'dict(_u("Ramp"))["Alpha"] == 13 and dict(_u("Ramp"))["Beta"] == 9 and "Gamma" not in dict(_u("Ramp"))'],
        ['4.3 Shows the largest total first', 2, '[r[0] for r in _u("Ramp")][:2] == ["Alpha", "Beta"] and _u("Bed") == [("Gamma", 40)]'],
        ['4.3 Includes items that were never borrowed, with a total of 0', 2, '_u("Ramp")[-1] == ("Delta", 0)'],
        ['4.4 The heading contains the kind', 1, '"ramp" in _head(_page("Ramp"))'],
        ['4.4 There is one list item for each item, with its total', 2, '_page("Ramp").lower().count("<li") == 3 and "Alpha" in _page("Ramp") and "13" in _page("Ramp")'],
        ['4.4 Shows "No items found" only when there are none', 1, '"no items found" in _page("Boat").lower() and "no items found" not in _page("Ramp").lower() and "Alpha" in _page("Ramp")'],
        ['4.4 Text from a visitor cannot add code to the page', 2, '"<script" not in _page("<script>x</script>").lower() and "&lt;script" in _page("<script>x</script>").lower()'],
      ], answer: `import html
import sqlite3


# Task 4.1
def create(con):
    con.execute("""CREATE TABLE items (
        item_id INTEGER PRIMARY KEY,
        name TEXT NOT NULL,
        kind TEXT NOT NULL)""")
    con.execute("""CREATE TABLE loans (
        loan_id INTEGER PRIMARY KEY,
        item_id INTEGER NOT NULL,
        borrower TEXT NOT NULL,
        days INTEGER NOT NULL,
        FOREIGN KEY (item_id) REFERENCES items(item_id))""")


# Task 4.2
def load(con):
    with open("items.txt") as file:
        for line in file:
            item_id, name, kind = line.strip().split(",")
            con.execute("INSERT INTO items VALUES (?, ?, ?)", (int(item_id), name, kind))
    with open("loans.txt") as file:
        for line in file:
            loan_id, item_id, borrower, days = line.strip().split(",")
            con.execute("INSERT INTO loans VALUES (?, ?, ?, ?)", (int(loan_id), int(item_id), borrower, int(days)))
    con.commit()


# Task 4.3
def usage(con, kind):
    # LEFT JOIN keeps the items that have no loans
    return con.execute("""SELECT items.name, COALESCE(SUM(loans.days), 0) AS total
        FROM items LEFT JOIN loans ON items.item_id = loans.item_id
        WHERE items.kind = ?
        GROUP BY items.item_id
        ORDER BY total DESC""", (kind,)).fetchall()


# Task 4.4
def results(con, kind):
    rows = usage(con, kind)
    page = "<h1>Results for " + html.escape(kind) + "</h1>"
    if len(rows) == 0:
        return page + "<p>No items found</p>"
    page = page + "<ul>"
    for name, total in rows:
        page = page + "<li>" + html.escape(name) + ": " + str(total) + " days</li>"
    return page + "</ul>"


con = sqlite3.connect(":memory:")
create(con)
load(con)
print(usage(con, "Wheelchair"))
print(results(con, "Wheelchair"))
` },
      { id: 'form', use: 'web', title: 'The search page', intro: 'This page sends the search. The preview updates as you type.', todo: [
        '**Task 4.5 [5]** Write a page with an `<h1>` heading, and a form that sends its data to `/search` with the **GET** method. The form has a text box named `kind`, a `<label>` that belongs to the text box, and a button that sends the form. Use CSS to give the heading any colour except black.',
      ], d: { rows: 16, start: '<style>\n\n</style>\n\n' }, marks: [
        ['A heading with some text', 1, (doc) => !!doc.querySelector('h1') && doc.querySelector('h1').textContent.trim().length > 0],
        ['A form that goes to `/search` with GET', 1, (doc) => { const f = doc.querySelector('form'); return !!f && f.getAttribute('action') === '/search' && (f.getAttribute('method') || 'get').toLowerCase() === 'get'; }],
        ['A text box named `kind`, with a label that belongs to it', 1, (doc) => { const i = doc.querySelector('form input[name=kind]'); return !!i && (i.getAttribute('type') || 'text') === 'text' && [...doc.querySelectorAll('label')].some((l) => l.textContent.trim() && ((i.id && l.htmlFor === i.id) || l.contains(i))); }],
        ['A button that sends the form', 1, (doc) => !!doc.querySelector('form button:not([type=button]):not([type=reset]), form input[type=submit]')],
        ['CSS that sets the colour of the heading', 1, (doc, src) => { const m = src.match(/h1[^{}]*\{(?:[^}]*[^-])?color ?: ?([^;}]+)/) || (doc.querySelector('h1') && (doc.querySelector('h1').getAttribute('style') || '').match(/(?:^|[^-])color ?: ?([^;]+)/)); return !!m && !['black', '#000', '#000000'].includes(m[1].trim()); }],
      ], answer: '<style>\n  h1 { color: teal; }\n</style>\n\n<h1>Borrow equipment</h1>\n<form action="/search" method="get">\n  <label for="kind">What do you need?</label>\n  <input type="text" id="kind" name="kind">\n  <button type="submit">Search</button>\n</form>\n' },
    ] },
  ],
};
