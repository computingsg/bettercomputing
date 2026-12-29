"""Writes the index.html of each course, and raises the ?v= number everywhere so that browsers fetch new files.

Run from anywhere:  python3 tools/pages.py 68

G1, G2 and H2 are written in full from the template below. The other pages keep their own HTML, and get the new
version number, the level bar, the security policy, the fonts, and the tags for link previews and icons.
"""
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
# Scripts carry "defer", so that the browser fetches them all at once. Without it, it fetched them one after another, because a page
# with a security policy in a meta tag is not read ahead: G0 has 39 scripts, and a phone waited 7 seconds.
LEVELS = [('g0', 'G0'), ('g1', 'G1'), ('g2', 'G2'), ('g3', 'G3'), ('h2', 'H2 (A-Level)')]
COURSES = {
    'g1': ('G1', 'Computers, documents, spreadsheets, media and games, one clear step at a time.', ['blocks', 'media']),
    'g2': ('G2', 'Computer fundamentals, spreadsheets, media, block programming and microcontrollers.', ['blocks', 'media']),
    'h2': ('H2', 'Data structures, databases, networks, security and machine learning for A-Level Computing.', ['blocks', 'media', 'sql', 'higher']),
}

SITE = 'https://computing.sg/bettercomputing/'
# What WhatsApp, Telegram and other apps show when somebody shares a link. The pictures are img/share-<key>.jpg.
SHARE = {
    'home': ('Start your future here', 'Teach a computer your secret sign, fool it, then fix it. Six free computing courses for students in Singapore.', 'Kaya and three friends build a train track at sunrise'),
    'g0': ('G0 Computing (The Missing Years)', 'Drum beats, bus journeys and hot afternoons, and the ideas inside them. For Secondary 1 and 2.', 'Kaya beside a school field, wondering about something'),
    'g1': ('Better G1 Computing', 'Make games, fix a tailor\'s computer and open up the things you use every day. For Secondary 3 and 4.', 'Kaya lays out the scenes of a sea turtle game'),
    'g2': ('Better G2 Computing', 'Program games, lights and small machines that help real people. For Secondary 3 and 4.', 'Kaya wires up a small windmill'),
    'g3': ('Better G3 Computing', 'Python, algorithms, networks and AI, through real cases and ten Singapore places. For Secondary 3 and 4.', 'Kaya plans a program with cards and string'),
    'tasks': ('Independent tasks', 'One task for each level, done alone, with real files and a marking guide for teachers.', 'Kaya works alone at a library table in the late afternoon'),
    'python': ('Python from zero', 'Learn Python from the very beginning, one small idea at a time.', 'Kaya and three friends build a train track at sunrise'),
    'pd': ('Supporting Computing Bosses', 'Professional development for Computing teachers, with courses, events, resources and people from here and around the world.', 'A kopitiam boss pours coffee while Kaya and Otah watch'),
    'students': ('Computing beyond class', 'Contests, programmes and courses run by others. Start with one that suits you.', 'Kavin shows two friends an app on a phone beside the school field'),
    'olympiads': ('Computing olympiads', 'What NOI, NOAI and NCO are, how hard they get, and how to begin from zero. With three small problems to try.', 'Tricia works out a puzzle at night, with a program on a laptop and a diagram on paper'),
    'dsa': ('A Comical Adventure to DSA', 'Comic episodes that you play. One wrong class, one ticket machine and one cat.', 'Devi and Irfan ride a flying ribbon of tickets over Singapore, with a ginger cat just out of reach'),
    'dsa/clues': ('Listen for the Clue', 'Real jobs do not tell you which algorithm to use. Find the sentence that does, in 23 short jobs.', 'Devi, Irfan, a man with grey hair and a ginger cat sit on a kerb with big maps while a helpful crowd points in every direction'),
    'dsa/review': ('Which Power Was That?', 'You have finished four episodes. Five short jobs show you what you still remember, with nothing new to learn.', 'Devi and Irfan walk through a void deck, and a ginger cat sits beside a red stool'),
    'dsa/python': ('Tell It to Q', 'Write the eight powers of Season 1 in Python. Read a program, repair one line, and finish one yourself.', 'A red ticket machine wraps Devi in a long ribbon of paper that whirls through an office'),
    'dsa/cats': ('Wrong DSA', 'Every cat in the world has vanished, and you have 8 tickets to find out when.', 'Devi and Irfan ride a flying ribbon of tickets over Singapore, with a ginger cat just out of reach'),
    'dsa/bottom-box': ('Why Is It Always at the Bottom?', 'Every shoe has vanished. The clue is in the bottom box, the crane can only lift the top one, and you have 5 tickets.', 'Devi rides a container high above a harbour, Irfan hangs on to the edge, and a ginger cat looks bored'),
    'dsa/taller': ('Are You Taller Than Me?', 'Nothing in the world is in order. Line up the first National Day Parade with 12 tickets, two people at a time.', 'Devi stretches to look as tall as a very tall marcher, and a ginger cat measures them with its tail'),
    'dsa/holes': ("You've Got Mail. Somewhere.", 'Ten thousand letters are in one heap. Find a rule that tells you which hole to look in, and serve the queue.', 'Devi bursts out of a hill of letters and holds one up, while a ginger cat sleeps in a pigeonhole'),
    'dsa/merlion': ("There's Another Me in This Box!", 'The Merlion is too tall to go under the bridge. Write a card of three lines that moves any stack of boxes.', 'Devi opens a box and finds a smaller Devi, who opens a smaller box'),
    'dsa/first-train': ("Haven't We Done This Already?", 'Somebody has choped the first MRT train. Find the best walk through six cars without trying all 239.', 'Five small Devis queue in a train to ask a tired Devi the same question, and Irfan offers her a pad of notes'),
    'dsa/coins': ('But It Always Works!', 'Irfan has a rule for giving change, and it has never failed. Find the one amount that breaks it.', 'Devi pours tiny coins onto the counter of an old shop in front of Irfan, who proudly holds up one big coin'),
    'dsa/rain': ('Did It Rain on My Laundry?', 'Makcik Ros must pay for every millimetre of rain on 31 days of washing. Answer the whole queue with 14 tickets.', 'Devi leans out of a window in heavy rain and grabs at flying washing, and a ginger cat floats past in a basket'),
    'dsa/ice': ('Sell Before It Melts!', 'Uncle Hock has 30 blocks of ice. Find the longest run of days that he can open, with two fingers and no going back.', 'A rainbow hill of ice kachang slides off its plate, and a ginger cat surfs down on a spoon'),
    'dsa/wedding': ('Not Beside That Auntie!', 'Seven aunties, one round table and at least ten old fights. Seat them one by one, and take the last one back when you are stuck.', 'Aunties in bright dresses turn their backs on each other around a wedding table, and a ginger cat sleeps in the middle'),
    'dsa/hall': ('Everybody Wants the Hall!', 'One hall, one Saturday and eleven bookings. Make as many groups happy as you can, and then write a rule that never fails.', 'A lion dance lion, a karaoke singer, a yoga teacher and a child with balloons are stuck in one narrow door'),
    'dsa/clinic': ('But I Was Here First!', 'The clinic is full, and more people keep coming. Seat them so that the most urgent person is always in front.', 'A nurse on a chair tries to keep order in a very full clinic, and a boy has a cooking pot stuck on his head'),
    'dsa/forms': ('You Need Form A First!', 'Twelve forms for one cat, and each one needs another one first. Find the order, and then find out why there is none.', 'A storm of blank forms blows through an office, and a ginger cat with a tie sits on a red stool'),
    'dsa/chat': ('Who Added Me?', 'The class chat has fallen into many small groups. Join them, and find out at once who belongs together.', 'A whirlwind of phones spins through a school canteen, and a ginger cat sits calmly in the middle'),
    'dsa/way': ('The Long Way Is Faster!', 'The big road looks like the shortest way home, and it is the slowest one. Ask your way through town, and be sure.', 'Four friends fly over an evening city on a huge paper map, with a ginger cat in front as the pilot'),
    'dsa/parade': ("Don't Let Go!", 'The first Chingay parade is about to begin, and each group knows only who walks behind it. Change the line without losing anybody.', 'Devi is stretched between a dancer and a red lion in a street parade, and a ginger cat rides on the lion'),
    'dsa/stage': ('Not That Pole!', 'A wooden stage must come down tonight, and one pole holds up all the others. Take it apart branch by branch, and leave that pole for last.', 'Irfan pulls at the biggest pole of a wooden opera stage at night while Devi holds two leaning poles, and a ginger cat sits on top'),
    'dsa/library': ('Where Does This Book Go?', 'New books arrive in the old National Library every day, and each one must be easy to find. Unpack three boxes in a good order, before a book ends up on the road.', 'Irfan pushes one book into a very long library shelf, and at the other end a row of books falls down into the arms of Devi'),
    'dsa/canteen': ('Pick One, Any One!', 'The next piece of the letter is under the best eraser in the school canteen. Pick one out of ten, and find out why the boy with the big smile always wins.', 'Irfan flicks an eraser across a long canteen table, Devi ducks behind a tray, and a ginger cat jumps after the eraser'),
    'dsa/hawker': ('Can We Eat at All Twelve?', 'Twelve hawker centres, one small ice lorry and almost 480 million ways to go. Find a trip that is good enough before the ice melts.', 'A small turquoise ice lorry races past food stalls with Irfan and Devi on the back, and a ginger cat slides over the ice'),
    'dsa/uncle': ('Uncle Never Loses', 'An old uncle at the void deck has not lost his tissue packet game for forty years, and he always lets you start. Find his secret, and beat him.', 'An old uncle sits behind a mountain of tissue packets, Irfan shakes his fists, and Devi looks closely at the packets'),
    'dsa/schools': ('The Right DSA', 'Four students want four schools, and every morning somebody wants to swap. Find the match that nobody wants to leave.', 'Irfan and Devi hold up a huge chart while students and school principals pull at their sleeves, and a ginger cat sits in a box of papers'),
    'dsa/extra': ('Extra Tickets', 'Short questions, mixed jobs, one real mess to fix and contest problems. Use one, use ten, or leave them all.', 'Devi is wrapped in a long ribbon of tickets that flies out of a red ticket machine'),
    'dsa/hippo': ('Have You Seen This Hippo?', 'In 1974 a hippo escaped from the zoo. Search the forest and find the shortest way to bring him home.', 'Devi holds up a drawing of a hippo, and the hippo stands right behind her'),
    'h2': ('Better H2 Computing', 'Data structures, databases, networks and machine learning, one real problem at a time. For A-Level.', 'Kaya draws a network on a glass board'),
}


# What a page may load, enforced by the browser. Anything not listed is refused, so a page cannot run a script typed into
# it or fetched from elsewhere. Keep scripts in files: an inline <script> or onclick="" will not run.
# cloudflareinsights.com is the visitor count that Cloudflare adds to every page of computing.sg.
POLICY = {
    'default-src': "'none'",
    'script-src': "'self' https://static.cloudflareinsights.com",
    'style-src': "'self' 'unsafe-inline'",
    'font-src': "'self'",
    'img-src': "'self' data:",
    'connect-src': "'self' https://cloudflareinsights.com",
    'base-uri': "'none'",
    'form-action': "'none'",
}
# Courses and the pages in PYDSA also run Python (lib/pyodide), which needs WebAssembly, a worker, and larger packages from this one folder.
PYTHON = {
    'script-src': " 'wasm-unsafe-eval'",
    'connect-src': ' https://cdn.jsdelivr.net/pyodide/v0.29.5/full/',
    'worker-src': 'blob:',
}

# Wrong DSA, the comic: overview, Season 1, Extra Tickets, Season 2, Season 3. A new episode also needs a line in SHARE
DSA = ('dsa', 'dsa/cats', 'dsa/bottom-box', 'dsa/taller', 'dsa/holes', 'dsa/hippo', 'dsa/merlion', 'dsa/first-train', 'dsa/coins', 'dsa/extra', 'dsa/clues', 'dsa/review', 'dsa/python',
       'dsa/rain', 'dsa/ice', 'dsa/wedding', 'dsa/hall', 'dsa/clinic', 'dsa/forms', 'dsa/chat', 'dsa/way', 'dsa/parade', 'dsa/stage', 'dsa/library', 'dsa/canteen', 'dsa/hawker', 'dsa/uncle', 'dsa/schools')

# Pages of the comic that run Python in the browser
PYDSA = ('dsa/python', 'dsa/parade', 'dsa/stage', 'dsa/library', 'dsa/canteen', 'dsa/hawker', 'dsa/uncle', 'dsa/schools')


def guard(key):
    up = '/bettercomputing/' if key == '404' else '' if key in ('home', 'pd', 'students', 'olympiads') else '../' * (key.count('/') + 1)
    rules = dict(POLICY)
    if key not in ('home', '404', 'tasks', *DSA, 'pd', 'pd-old', 'students', 'olympiads') or key in PYDSA:
        for k, v in PYTHON.items():
            rules[k] = rules.get(k, '') + v
    policy = '; '.join(f'{k} {v}' for k, v in rules.items())
    return '\n'.join([
        '<!-- guard: written by tools/pages.py -->',
        f'<meta http-equiv="Content-Security-Policy" content="{policy}">',
        f'<link rel="stylesheet" href="{up}css/fonts/fonts.css">',
        '<!-- /guard -->'])


def share(key):
    title, line, alt = SHARE[key]
    icon = 'home' if key in ('tasks', 'python', 'pd', 'students', 'olympiads', *DSA) else key  # these have no icons of their own
    art = 'home' if key == 'python' else key.replace('/', '-')
    up = '' if key in ('home', 'pd', 'students', 'olympiads') else '../' * (key.count('/') + 1)
    url = SITE + {'home': '', 'pd': 'pd.html', 'students': 'students.html', 'olympiads': 'olympiads.html'}.get(key, key + '/')
    tags = [('og:type', 'website'), ('og:site_name', 'Better Computing'), ('og:title', title), ('og:description', line), ('og:url', url),
            ('og:image', f'{SITE}img/share-{art}.jpg'), ('og:image:type', 'image/jpeg'), ('og:image:width', '1200'), ('og:image:height', '630'), ('og:image:alt', alt)]
    return '\n'.join([
        '<!-- share: written by tools/pages.py -->',
        *(f'<meta property="{k}" content="{v}">' for k, v in tags),
        '<meta name="twitter:card" content="summary_large_image">',
        f'<link rel="icon" type="image/png" sizes="32x32" href="{up}img/icon/{icon}-32.png">',
        f'<link rel="icon" type="image/svg+xml" sizes="any" href="{up}img/icon/{icon}.svg">',
        f'<link rel="apple-touch-icon" href="{up}img/icon/{icon}-180.png">',
        '<!-- /share -->'])


# The line at the bottom of every page of the comic. The other pages have their own copy of it
LICENCE = ('<p class="lic">Free to share and adapt for non-commercial use, with credit, under '
           '<a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" rel="license">CC BY-NC-SA 4.0</a>.</p>')
MADE = LICENCE + ('<p class="made"><span>Made with <span role="img" aria-label="love">❤️</span> by humans steering AI. Spot a hallucination? <span aria-hidden="true">✉️</span> '
        '<a href="mailto:hello@computing.sg">hello@computing.sg</a></span><a class="by" href="https://computing.sg/"><img src="{up}img/computingsg.svg" alt="ComputingSG" width="198" height="28" loading="lazy"></a></p>')


def comic_foot(path, key):
    s = path.read_text()
    s = re.sub(r'(<p class="lic">.*?</p>)?<p class="made">.*?</p>(?=</div></footer>)', '', s, flags=re.S)
    s = s.replace('</div></footer>', MADE.replace('{up}', '../' * (key.count('/') + 1)) + '</div></footer>')
    path.write_text(s)


def bar(here):
    links = ''.join(f'<a href="../{k}/"' + (' aria-current="true"' if k == here else '') + f'>{n}</a>' for k, n in LEVELS)
    return f'<nav class="levels" aria-label="Courses"><a href="../" title="All courses">All</a>{links}</nav>'


def stamp(path, version, here=None, bars=True):
    s = re.sub(r'\?v=\d+', '?v=' + version, path.read_text())
    s = re.sub(r'<!-- guard.*?/guard -->', lambda _: guard(here or 'home'), s, flags=re.S)
    if '<!-- share' in s:
        s = re.sub(r'<!-- share.*?/share -->', lambda _: share(here or 'home'), s, flags=re.S)
    if here and bars:
        s = re.sub(r'<nav class="levels".*?</nav>', bar(here), s, flags=re.S)
    path.write_text(s)


def course(key, version):
    name, line, extra = COURSES[key]
    extras = ''.join(f'<script defer src="../js/{x}.js?v={version}"></script>\n' for x in extra)
    return f'''<!DOCTYPE html>
<html lang="en-SG" data-edition="classic" data-level="{key}">
<head>
<meta charset="utf-8">
{guard(key)}
<title>Better {name} Computing</title>
<meta name="description" content="Better {name} Computing for students in Singapore. {line}">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#17325c">
{share(key)}
<link rel="stylesheet" href="../css/style.css?v={version}">
<link rel="stylesheet" href="../css/classic.css?v={version}">
<link rel="stylesheet" href="../css/blocks.css?v={version}">
<link rel="stylesheet" href="../css/saga.css?v={version}">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
{bar(key)}
<header class="top">
  <a class="brand" href="#topics"><img src="../img/otah.webp" alt="" width="30" height="50"><b>Better {name} Computing</b></a>
  <div class="edition" role="group" aria-label="Edition"><button type="button" data-ed="story" aria-pressed="false" title="Learn through one long story">Story</button><button type="button" data-ed="classic" aria-pressed="true" title="Learn topic by topic, in syllabus order">Classic</button></div>
  <nav aria-label="Main"></nav>
</header>
<main id="main" tabindex="-1"><p class="boot">Opening the course...</p></main>
<footer>
  <div><b>Better {name} Computing</b><p>{line} Your progress stays in this browser and is never sent anywhere.</p><p class="made">Made with <span role="img" aria-label="love">❤️</span> by humans steering AI. Spot a hallucination? <span aria-hidden="true">✉️</span> <a href="mailto:hello@computing.sg">hello@computing.sg</a></p><p class="made">Free to share and adapt for non-commercial use, with credit, under <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" rel="license">CC BY-NC-SA 4.0</a>.</p></div>
  <p id="foot-links"></p>
  <a class="by" href="https://computing.sg/"><img src="../img/computingsg.svg" alt="ComputingSG" width="198" height="28"></a>
</footer>
<div id="live" class="sr" aria-live="polite"></div>
<script defer src="level.js?v={version}"></script>
<script defer src="../js/core.js?v={version}"></script>
<script defer src="../js/widgets.js?v={version}"></script>
<script defer src="../js/python.js?v={version}"></script>
<script defer src="topics.js?v={version}"></script>
<script defer src="../js/classic.js?v={version}"></script>
<script defer src="paper.js?v={version}"></script>
<script defer src="../js/classic-more.js?v={version}"></script>
{extras}<script defer src="../js/exam.js?v={version}"></script>
<script defer src="story.js?v={version}"></script>
<script defer src="../js/saga.js?v={version}"></script>
<script defer src="../js/sub.js?v={version}"></script>
</body>
</html>
'''


if __name__ == '__main__':
    if len(sys.argv) != 2 or not sys.argv[1].isdigit():
        sys.exit(__doc__)
    V = sys.argv[1]
    was = int(re.search(r'\?v=(\d+)', (ROOT / 'index.html').read_text())[1])
    if int(V) < was:
        sys.exit(f'The site is at version {was}. A lower number would show returning visitors old files, so use {was + 1}.')
    for k in COURSES:
        (ROOT / k / 'index.html').write_text(course(k, V))
    for k in ('g0', 'g3', 'tasks', 'python'):
        stamp(ROOT / k / 'index.html', V, k)
    for k in DSA:
        stamp(ROOT / k / 'index.html', V, k, bars=False)
        comic_foot(ROOT / k / 'index.html', k)
    stamp(ROOT / 'index.html', V)
    stamp(ROOT / '404.html', V, '404', bars=False)
    stamp(ROOT / 'pd.html', V, 'pd', bars=False)  # it sits beside the front page, so its level bar has the front page's links
    stamp(ROOT / 'students.html', V, 'students', bars=False)
    stamp(ROOT / 'olympiads.html', V, 'olympiads', bars=False)
    for page in sorted((ROOT / 'pd').glob('*.html')):  # the copies of earlier months, from tools/pd-archive.js
        stamp(page, V, 'pd-old', bars=False)
