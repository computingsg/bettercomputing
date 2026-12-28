/* Tell It to Q: the eight powers of Season 1 in Python. Each power has three steps.
   read: a program, a question and three answers. fix: a program with one mistake. write: a program with gaps, written ____.
   check: tests in Python, run after the program. An assert message is what the reader sees. way: one right program */
window.POWERS = [
{ name: 'Halve', ep: 'cats', about: 'Uncle Lim has the price of his chicken rice for every year, in one list. The price never went down. When did it first cost $3 or more?',
  fresh: [['prices[3]', 'The value at place 3. Python counts from 0, so this is the fourth value.'], ['a // b', 'Divides, and rounds down to a whole number. 7 // 2 is 3.']],
  read: { code: `prices = [2.0, 2.0, 2.2, 2.5, 3.0, 3.0, 3.5]
low = 0
high = 6
middle = (low + high) // 2
print(middle, prices[middle])`, q: 'What does Q print?', a: [['3 2.5', '(0 + 6) // 2 is 3, and place 3 is the fourth price.', 1], ['3 2.2', 'Python counts from 0. Place 0 has the first price, so which price is at place 3?'], ['4 3.0', 'Work out (0 + 6) // 2 first.']] },
  fix: { task: 'This program should find the first place with a price of $3 or more. There is always at least one such price. But Q never stops. Repair one line.', code: `def first_three(prices):
    low = 0
    high = len(prices) - 1
    while low < high:
        middle = (low + high) // 2
        if prices[middle] >= 3:
            high = middle
        else:
            low = middle
    return low

print(first_three([2.0, 2.2, 2.5, 3.0, 3.5]))`,
    check: `assert first_three([2.0, 2.2, 2.5, 3.0, 3.5]) == 3, "For 2.0, 2.2, 2.5, 3.0, 3.5 the answer should be 3."
assert first_three([3.0, 3.5]) == 0, "What if the first price is already 3.0? Then the answer should be 0."
assert first_three([1.0, 2.9, 3.1]) == 2, "For 1.0, 2.9, 3.1 the answer should be 2."`,
    hints: ['Think of only two prices, 2.5 and 3.0. Then low is 0 and high is 1, so middle is 0. What happens to low?', 'If the price in the middle is too low, the middle itself cannot be the answer. Start one place after it.'],
    way: ['            low = middle\n', '            low = middle + 1\n'], win: 'Now the part that is left gets smaller every time, so the loop must end.' },
  write: { task: 'Block numbers stand in order in a list. Write a program that gives the place of the number that you want, or -1 if it is not there. Look at as few numbers as you can.', code: `def find(blocks, wanted):
    low = 0
    high = len(blocks) - 1
    while low <= high:
        middle = (low + high) // 2
        if blocks[middle] == wanted:
            return ____
        elif blocks[middle] < wanted:
            low = ____
        else:
            high = ____
    return -1

print(find([12, 35, 48, 77, 90], 77))`,
    check: `class _L(list):
    # Counts every look, also with "in", index and a for loop
    looks = 0
    def __getitem__(self, i):
        _L.looks += len(range(*i.indices(len(self)))) if isinstance(i, slice) else 1
        return list.__getitem__(self, i)
    def __iter__(self):
        for i in range(len(self)):
            yield self[i]
    def __contains__(self, x):
        return any(y == x for y in self)
    def index(self, x):
        for i in range(len(self)):
            if self[i] == x:
                return i
        raise ValueError("not in the list")
assert find([12, 35, 48, 77, 90], 77) == 3, "77 is at place 3."
assert find([12, 35, 48, 77, 90], 12) == 0, "12 is at place 0."
assert find([12, 35, 48, 77, 90], 90) == 4, "90 is at place 4."
assert find([12, 35, 48, 77, 90], 50) == -1, "50 is not in the list, so the answer should be -1."
assert find([], 5) == -1, "An empty list should give -1."
for _n in (1000, 1001):
    for _p in (0, _n // 2, _n - 1):
        _b = _L(range(0, 2 * _n, 2))
        _L.looks = 0
        assert find(_b, 2 * _p) == _p, "In a list of " + str(_n) + " numbers, it does not find the one at place " + str(_p) + "."
        assert _L.looks <= 40, "It finds the number, but it looks at too many places. Throw half away each time."
    _L.looks = 0
    assert find(_b, 777) == -1, "A number that is not in a long list should give -1."
    assert _L.looks <= 40, "When the number is not there, it looks at too many places. Throw half away each time."`,
    hints: ['When you have found the number, the answer is its place, not the number itself.', 'If the number in the middle is too small, go on one place after it. If it is too big, go on one place before it.'],
    way: ['____', 'middle', 'middle + 1', 'middle - 1'], win: 'Even in a list of 1,000 numbers, the loop runs at most ten times.' } },

{ name: 'Stack Up', ep: 'bottom-box', about: 'A Python list can be a stack. The end of the list is the top of the pile.',
  fresh: [['pile.append(x)', 'Puts x on top of the pile.'], ['pile.pop()', 'Takes off the top thing, and gives it to you.'], ['pile[-1]', 'The top thing, which stays where it is.']],
  read: { code: `pile = []
pile.append("shoes")
pile.append("fan")
pile.append("rice")
pile.pop()
pile.append("ducks")
print(pile[-1], len(pile))`, q: 'What does Q print?', a: [['ducks 4', 'Four things went in, but did they all stay?'], ['rice 3', 'The rice was on top, and then pop took it off.'], ['ducks 3', 'The rice came off, and the ducks took its place on top.', 1]] },
  fix: { task: 'You type words, and "undo" should take away the newest word. There is always a word left to take away. Q takes away the wrong one. Repair one line.', code: `def type_words(words):
    pile = []
    for word in words:
        if word == "undo":
            pile.pop(0)
        else:
            pile.append(word)
    return pile

print(type_words(["I", "love", "homework", "undo", "cats"]))`,
    check: `assert type_words(["I", "love", "homework", "undo", "cats"]) == ["I", "love", "cats"], "After the undo, I love cats should be left."
assert type_words(["a", "b", "c", "undo", "undo"]) == ["a"], "Two undos after a, b, c should leave only a."
assert type_words(["a"]) == ["a"], "With no undo, every word should stay."`,
    hints: ['Look at the output. Which word did Q take away?', 'pop(0) takes the thing at place 0, which is the bottom. What does pop() take, with nothing in the brackets?'],
    way: ['pile.pop(0)', 'pile.pop()'], win: 'The last word in is the first word out.' },
  write: { task: 'Devi walks through a strange corridor and remembers every turn. To get back, she needs the turns in the opposite order, and every left becomes a right.', code: `def way_back(turns):
    pile = []
    for turn in turns:
        pile.append(turn)
    back = []
    while len(pile) > 0:
        turn = ____
        if turn == "left":
            back.append(____)
        else:
            back.append(____)
    return back

print(way_back(["left", "left", "right"]))`,
    check: `assert way_back(["left", "left", "right"]) == ["left", "right", "right"], "For left, left, right the way back is left, right, right."
assert way_back(["left"]) == ["right"], "For one left, the way back is one right."
assert way_back([]) == [], "With no turns, there is nothing to walk back."`,
    hints: ['Which turn did Devi make last? She needs that one first, and it must leave the pile.', 'A left turn becomes "right" on the way back, with the quotation marks.'],
    way: ['____', 'pile.pop()', '"right"', '"left"'], win: 'The pile turned the order around for you.' } },

{ name: 'Line Up', ep: 'taller', about: 'People arrive one at a time. Each one must go straight to the right place in the line.',
  fresh: [['line.insert(2, x)', 'Puts x at place 2. Everything after it moves back by one.'], ['sorted(times)', 'Gives you a new list, from the smallest to the biggest.']],
  read: { code: `line = [150, 158, 163]
new = 160
place = 0
while place < len(line) and line[place] < new:
    place = place + 1
line.insert(place, new)
print(place, line)`, q: 'What does Q print?', a: [['3 [150, 158, 163, 160]', 'The loop stops as soon as somebody is not shorter than 160.'], ['2 [150, 158, 160, 163]', 'Two people are shorter than 160, so the new one goes to place 2.', 1], ['2 [150, 160, 158, 163]', 'Count the places from 0. Who stands at place 2 now?']] },
  fix: { task: 'The line should go from the shortest to the tallest. Q makes it the wrong way round. Change one sign.', code: `def line_up(people):
    line = []
    for person in people:
        place = 0
        while place < len(line) and line[place] > person:
            place = place + 1
        line.insert(place, person)
    return line

print(line_up([163, 150, 171, 158]))`,
    check: `assert line_up([163, 150, 171, 158]) == [150, 158, 163, 171], "For 163, 150, 171, 158 the line should be 150, 158, 163, 171."
assert line_up([160, 160, 155]) == [155, 160, 160], "Two people can have the same height."
assert line_up([]) == [], "With nobody there, the line should be empty."`,
    hints: ['The loop walks past some people. Whom should the new person walk past?', 'Walk on while the person at that place is shorter than the new one.'],
    way: ['line[place] > person', 'line[place] < person'], win: 'This is insertion sort, and you have just repaired it.' },
  write: { task: 'You have the times of all runners in a race, in no order. There are at least two of them. How close were the two closest runners? Let Python sort the list first.', code: `def closest_gap(times):
    line = ____
    best = line[1] - line[0]
    for i in range(1, len(line)):
        gap = ____
        if gap < best:
            ____
    return best

print(closest_gap([71, 64, 90, 66, 80]))`,
    check: `assert closest_gap([71, 64, 90, 66, 80]) == 2, "For 71, 64, 90, 66, 80 the closest two are 64 and 66, so the answer is 2."
assert closest_gap([10, 30, 60, 61]) == 1, "For 10, 30, 60, 61 the answer is 1."
assert closest_gap([5, 9]) == 4, "For two runners, 5 and 9, the answer is 4."
assert closest_gap([7, 20, 7]) == 0, "Two runners with the same time have a gap of 0."`,
    hints: ['After sorting, the two closest runners stand side by side. So you only need the gap between place i and the place before it.', 'The gap is line[i] - line[i - 1]. If it is smaller than the best one, it becomes the new best.'],
    way: ['____', 'sorted(times)', 'line[i] - line[i - 1]', 'best = gap'], win: 'Sorting was not the job. It made the job easy.' } },

{ name: 'Pigeonhole', ep: 'holes', about: 'Auntie Mei writes in her notebook who owes her money. Python has a wall of pigeonholes too. It is called a dictionary, and Python chooses the holes for you.',
  fresh: [['owes = {}', 'An empty dictionary.'], ['owes["Ali"] = 2', 'Puts 2 under the name Ali.'], ['name in owes', 'True if there is something under this name.']],
  read: { code: `owes = {}
owes["Ali"] = 2
owes["Mei"] = 3
owes["Ali"] = owes["Ali"] + 4
print(owes["Ali"], len(owes))`, q: 'What does Q print?', a: [['6 2', 'Ali owes 2 + 4, and there are two names.', 1], ['4 2', 'The new amount is the old one plus 4.'], ['6 3', 'Three lines put something in. But how many different names are there?']] },
  fix: { task: 'Q should add up what each person owes. Ali borrowed twice, but Q remembers only one amount. Repair one line.', code: `def total_owed(notes):
    owes = {}
    for name, money in notes:
        if name in owes:
            owes[name] = money
        else:
            owes[name] = money
    return owes

print(total_owed([("Ali", 2), ("Mei", 3), ("Ali", 4)]))`,
    check: `assert total_owed([("Ali", 2), ("Mei", 3), ("Ali", 4)]) == {"Ali": 6, "Mei": 3}, "Ali should owe 6 and Mei should owe 3."
assert total_owed([("Tan", 1), ("Tan", 1), ("Tan", 1)]) == {"Tan": 3}, "Three notes of 1 for Tan should make 3."
assert total_owed([]) == {}, "With no notes, nobody owes anything."`,
    hints: ['Look at the two lines that start with owes[name]. They are the same, but they should do different things.', 'If the name is already there, add the money to the old amount.'],
    way: ['        if name in owes:\n            owes[name] = money', '        if name in owes:\n            owes[name] = owes[name] + money'], win: 'One look for each note, and no searching in the notebook.' },
  write: { task: 'People sign a list at the door. Give the first name that appears a second time, or None if every name is different.', code: `def first_repeat(names):
    seen = {}
    for name in names:
        if ____:
            return ____
        ____
    return None

print(first_repeat(["Ali", "Mei", "Tan", "Mei", "Ali"]))`,
    check: `class _N(str):
    n = 0
    def __eq__(self, o):
        _N.n += 1
        return str.__eq__(self, o)
    __hash__ = str.__hash__
assert first_repeat(["Ali", "Mei", "Tan", "Mei", "Ali"]) == "Mei", "Mei is the first name that comes a second time."
assert first_repeat(["Ali", "Ali"]) == "Ali", "For Ali, Ali the answer should be Ali."
assert first_repeat(["Ali", "Mei"]) is None, "When all names are different, the answer should be None."
assert first_repeat([]) is None, "An empty list should give None."
assert first_repeat([_N("p" + str(i)) for i in range(300)]) is None and _N.n < 3000, "It works, but it compares every name with all the others. Look in the dictionary instead."`,
    hints: ['For each name, first ask if it is already in seen.', 'If it is not there yet, put it in. Any value will do, such as True.'],
    way: ['____', 'name in seen', 'name', 'seen[name] = True'], win: 'You never had to compare a name with all the others.' } },

{ name: 'Explore', ep: 'hippo', about: 'In a program, a graph can be a dictionary. Under each place, there is a list of the places next to it.',
  fresh: [['paths["Zoo"]', 'The list of places next to the zoo.'], ['line.pop(0)', 'Takes the first one from the front, as in a queue.']],
  read: { code: `friends = {
    "Devi": ["Irfan", "Mei"],
    "Irfan": ["Devi", "Sam"],
    "Mei": ["Devi"],
    "Sam": ["Irfan"],
}
line = ["Devi"]
first = line.pop(0)
for name in friends[first]:
    line.append(name)
print(first, line)`, q: 'What does Q print?', a: [['Devi ["Devi", "Irfan", "Mei"]', 'Devi has left the line. What did pop(0) do?'], ['Devi ["Irfan", "Sam"]', 'Whose friends does the loop visit?'], ['Devi ["Irfan", "Mei"]', "Devi leaves the line, and her two friends join it. Q itself prints single quotation marks.", 1]] },
  fix: { task: 'Q should find the fewest steps from one place to another. There is always a way. It finds a way, but the number is too big. Repair one line.', code: `def fewest(paths, start, goal):
    steps = {start: 0}
    line = [start]
    while len(line) > 0:
        place = line.pop()
        for after in paths[place]:
            if after not in steps:
                steps[after] = steps[place] + 1
                line.append(after)
    return steps[goal]

forest = {
    "Zoo": ["Hut", "Pond"],
    "Hut": ["Zoo", "Hippo"],
    "Pond": ["Zoo", "Rock"],
    "Rock": ["Pond", "Tree"],
    "Tree": ["Rock", "Hippo"],
    "Hippo": ["Hut", "Tree"],
}
print(fewest(forest, "Zoo", "Hippo"))`,
    check: `_f = {"Zoo": ["Hut", "Pond"], "Hut": ["Zoo", "Hippo"], "Pond": ["Zoo", "Rock"], "Rock": ["Pond", "Tree"], "Tree": ["Rock", "Hippo"], "Hippo": ["Hut", "Tree"]}
assert fewest(_f, "Zoo", "Hippo") == 2, "From the zoo, the hippo is only 2 steps away, through the hut."
assert fewest(_f, "Zoo", "Zoo") == 0, "From the zoo to the zoo is 0 steps."
assert fewest(_f, "Zoo", "Tree") == 3, "From the zoo to the tree is 3 steps."
_g = {"A": ["B", "C"], "B": ["A", "E"], "C": ["A", "D"], "D": ["C", "E"], "E": ["B", "D"]}
assert fewest(_g, "A", "E") == 2 and fewest(_g, "E", "A") == 2, "It should also work on another map."`,
    hints: ['Who should be next, the place that has waited longest, or the newest one?', 'pop() takes the newest place, like a stack. A queue takes the first one.'],
    way: ['line.pop()', 'line.pop(0)'], win: 'With a queue, all the places one step away come before the places two steps away. For very big maps, pop(0) is slow, because everybody behind moves up by one place. Programmers then use a deque with popleft().' },
  write: { task: 'Devi tells her friends some news, and they tell their friends. How many people hear it in the end? Devi counts too.', code: `def how_many(friends, start):
    heard = {start: True}
    line = [start]
    while len(line) > 0:
        person = ____
        for friend in ____:
            if friend not in heard:
                heard[friend] = True
                ____
    return ____

class_4a = {"Devi": ["Irfan"], "Irfan": ["Devi", "Mei"], "Mei": ["Irfan"], "Sam": ["Jo"], "Jo": ["Sam"]}
print(how_many(class_4a, "Devi"))`,
    check: `_c = {"Devi": ["Irfan"], "Irfan": ["Devi", "Mei"], "Mei": ["Irfan"], "Sam": ["Jo"], "Jo": ["Sam"]}
assert how_many(_c, "Devi") == 3, "Devi, Irfan and Mei hear it, so the answer is 3."
assert how_many(_c, "Sam") == 2, "If Sam starts, only Sam and Jo hear it."
assert how_many({"A": []}, "A") == 1, "Somebody with no friends is still one person."
assert how_many({"A": ["B", "C"], "B": ["A", "C", "D"], "C": ["A", "B", "D"], "D": ["B", "C"]}, "A") == 4, "Nobody should count twice, even if two friends tell them."`,
    hints: ['Take the next person from the front of the line, and go through the friends of that person.', 'A friend who has just heard the news must join the line. In the end, count the names in heard with len.'],
    way: ['____', 'line.pop(0)', 'friends[person]', 'line.append(friend)', 'len(heard)'], win: 'Sam and Jo never hear it, because no path leads to them.' } },

{ name: 'Box in a Box', ep: 'merlion', about: 'A function may call itself, as long as the job gets smaller and there is a smallest job.',
  fresh: [['return', 'Leaves the function at once, and gives back the answer.'], ['type(thing) == list', 'True if the thing is itself a list.']],
  read: { code: `def count(n):
    if n == 0:
        return
    print(n)
    count(n - 1)

count(3)`, q: 'Which numbers does Q print, from top to bottom?', a: [['1, 2, 3', 'Q prints n first, and only then asks the smaller copy. What is n at the start?'], ['3, 2, 1', 'Each copy prints its own number, and then calls a smaller copy.', 1], ['3, 2, 1, 0', 'What does the function do when n is 0?']] },
  fix: { task: 'A folder is a list. It has numbers in it, which are file sizes, and maybe more folders. Q gets the size of the folders inside wrong. Repair one line.', code: `def size(folder):
    total = 0
    for thing in folder:
        if type(thing) == list:
            total = total + len(thing)
        else:
            total = total + thing
    return total

print(size([5, [10, 20], 3]))`,
    check: `assert size([5, [10, 20], 3]) == 38, "5 + 10 + 20 + 3 should make 38."
assert size([1, [2, [3, [4]]]]) == 10, "There can be folders inside folders inside folders. 1 + 2 + 3 + 4 is 10."
assert size([]) == 0, "An empty folder has the size 0."`,
    hints: ['len(thing) says how many things are in the folder. That is not their size.', 'Which function do you already have that works out the size of a folder?'],
    way: ['len(thing)', 'size(thing)'], win: 'The function trusts a smaller copy of itself with each folder inside.' },
  write: { task: 'How many lifts does the crane need for a stack of n boxes? First move the n - 1 boxes on top, then lift the biggest one, and then move the n - 1 boxes again.', code: `def lifts(n):
    if n == 0:
        return ____
    smaller = ____
    return ____

print(lifts(3))`,
    check: `assert lifts(0) == 0, "With no boxes, the crane needs 0 lifts."
assert lifts(1) == 1, "One box needs 1 lift."
assert lifts(3) == 7, "Three boxes need 7 lifts."
assert lifts(10) == 1023, "Ten boxes need 1,023 lifts."`,
    hints: ['The smaller job is the same job with n - 1 boxes. Ask the function itself.', 'You do the smaller job twice, and lift the biggest box once in between.'],
    way: ['____', '0', 'lifts(n - 1)', 'smaller + 1 + smaller'], win: 'Three lines are enough for any number of boxes. The crane still has to make all the lifts.' } },

{ name: 'Write It Down', ep: 'first-train', about: 'You climb one or two steps at a time. In how many ways can you reach step n? The last move comes from one step below or from two steps below.',
  fresh: [['range(2, 6)', 'The numbers 2, 3, 4 and 5. The last one is left out.'], ['max(a, b)', 'The bigger one of the two.']],
  read: { code: `ways = [1, 1]
for step in range(2, 6):
    ways.append(ways[step - 1] + ways[step - 2])
print(ways[5])`, q: 'What does Q print?', a: [['5', 'That is the note for step 4. Go on for one more step.'], ['8', 'The notes are 1, 1, 2, 3, 5, 8.', 1], ['10', 'Each new note is the sum of the two notes before it.']] },
  fix: { task: 'This program looks into its notes, but the notes stay empty. So it works out the same steps again and again. Add one line.', code: `def climb(n, notes):
    if n < 2:
        return 1
    if n in notes:
        return notes[n]
    answer = climb(n - 1, notes) + climb(n - 2, notes)
    return answer

print(climb(10, {}))`,
    check: `_d = {}
assert climb(12, _d) == 233, "For 12 steps the answer should be 233."
_w = [1, 1]
for _i in range(2, 13):
    _w.append(_w[-1] + _w[-2])
assert all(_d.get(_i) == _w[_i] for _i in range(2, 13)), "The answer is right, but the notes are not. For 12 steps, there should be a note for each step from 2 to 12."
assert climb(80, {}) == 37889062373143906, "For 80 steps the answer is not right yet."`,
    hints: ['When Q has worked out an answer, where should it go?', 'Before the last return, put the answer into notes under n.'],
    way: ['    return answer', '    notes[n] = answer\n    return answer'], win: 'With notes, 80 steps are easy. Without them, Q would need more steps than you could wait for.' },
  write: { task: 'Every seat in a row has some packets of tissue, and there is at least one seat. Irfan may take from any seats, but never from two seats side by side. What is the most that he can get?', code: `def most(seats):
    best = [0, seats[0]]
    for i in range(1, len(seats)):
        leave = best[i]
        take = ____
        best.append(____)
    return best[-1]

print(most([3, 8, 4, 1, 7]))`,
    check: `assert most([3, 8, 4, 1, 7]) == 15, "For 3, 8, 4, 1, 7 he should take 8 and 7, which makes 15."
assert most([5]) == 5, "With one seat of 5, the answer is 5."
assert most([2, 9]) == 9, "For 2, 9 he takes only the 9."
assert most([5, 1, 1, 5]) == 10, "For 5, 1, 1, 5 he can take both fives, which makes 10."
assert most([4, 4, 4, 4, 4]) == 12, "For five seats of 4, he can take three of them."`,
    hints: ['best[i] is the most that he can get from the first i seats. If he takes seat i, he cannot take the seat before it. So which older note can he use?', 'take is seats[i] + best[i - 1]. The new note is the bigger one of leave and take.'],
    way: ['____', 'seats[i] + best[i - 1]', 'max(leave, take)'], win: 'Each new seat needed only two old notes.' } },

{ name: 'Prove It', ep: 'coins', about: 'A program that works on your example is not yet right. Look for the case that breaks it.',
  fresh: [['numbers[0]', 'The first value in the list.'], ['None', 'Python\'s word for "nothing".']],
  read: { code: `coins = [4, 3, 1]
left = 6
used = 0
for coin in coins:
    while left >= coin:
        left = left - coin
        used = used + 1
print(used)`, q: 'Q pays 6 with the biggest coin first. How many coins does it use?', a: [['2', 'Two coins of 3 would be better. But this program always takes the biggest coin first.'], ['3', 'It takes 4, 1 and 1. Two coins of 3 would be enough, so the rule is not always best.', 1], ['6', 'That would be six coins of 1. Which coin does the program try first?']] },
  fix: { task: 'Irfan says that this always finds the highest temperature. There is always at least one in the list. It works for Singapore. Find a list that breaks it, and then repair one line.', code: `def highest(temperatures):
    best = 0
    for t in temperatures:
        if t > best:
            best = t
    return best

print(highest([29, 33, 31]))`,
    check: `assert highest([29, 33, 31]) == 33, "For 29, 33, 31 the answer should be 33."
assert highest([-8, -3, -12]) == -3, "Try a cold place. For -8, -3, -12 the highest is -3."
assert highest([-5]) == -5, "One cold day of -5 should give -5."
assert highest([4, 9, 2]) == 9, "For 4, 9, 2 the answer should be 9."`,
    hints: ['What does the program say about a winter in Iceland, with -8, -3 and -12?', 'Start with a temperature that is really in the list, such as the first one.'],
    way: ['best = 0', 'best = temperatures[0]'], win: 'The mistake was there all the time. Your example was too kind to show it.' },
  write: { task: 'The command quick takes the biggest coin first. The command sure always finds the fewest coins, but it is slow. Let Q find the first amount for which they do not agree, or None if there is none up to the limit.', code: `coins = [4, 3, 1]

def quick(amount):
    used = 0
    for coin in coins:
        used = used + amount // coin
        amount = amount % coin
    return used

def sure(amount):
    best = [0]
    for a in range(1, amount + 1):
        best.append(1 + min(best[a - c] for c in coins if c <= a))
    return best[amount]

def first_break(limit):
    for amount in range(1, limit + 1):
        if ____:
            return ____
    return None

print(first_break(20))`,
    check: `assert first_break(20) == 6, "With coins of 4, 3 and 1, the first amount that breaks the rule is 6."
assert first_break(5) is None, "Up to 5, the two always agree, so the answer should be None."
assert first_break(6) == 6, "The limit is one of the amounts too. For a limit of 6, the answer should be 6."
assert first_break(7) == 6, "For a limit of 7, the answer should still be 6."
_o = first_break.__globals__["quick"]
first_break.__globals__["quick"] = lambda a: 99 if a == 3 else first_break.__globals__["sure"](a)
_r = first_break(20)
first_break.__globals__["quick"] = _o
assert _r == 3, "It should call quick and sure for every amount, and not only know the answer 6."`,
    hints: ['Call both functions with the same amount, and compare what they give back.', 'Two answers are different if a != b. Then give back the amount.'],
    way: ['____', 'quick(amount) != sure(amount)', 'amount'], win: 'Q has done the boring part of your proof. Contest programmers test their own programs in this way.' } }];
