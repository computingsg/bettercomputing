"""Writes the index.html of each course, and raises the ?v= number everywhere so that browsers fetch new files.

Run from anywhere:  python3 tools/pages.py 68

G1, G2 and H2 are written in full from the template below. The other pages keep their own HTML, and get the new
version number and the level bar.
"""
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
LEVELS = [('g0', 'G0'), ('g1', 'G1'), ('g2', 'G2'), ('g3', 'G3'), ('h2', 'H2 (A-Level)')]
COURSES = {
    'g1': ('G1', 'Computers, documents, spreadsheets, media and games, one clear step at a time.', ['blocks', 'media']),
    'g2': ('G2', 'Computer fundamentals, spreadsheets, media, block programming and microcontrollers.', ['blocks', 'media']),
    'h2': ('H2', 'Data structures, databases, networks, security and machine learning for A-Level Computing.', ['blocks', 'media', 'sql', 'higher']),
}


def bar(here):
    links = ''.join(f'<a href="../{k}/"' + (' aria-current="true"' if k == here else '') + f'>{n}</a>' for k, n in LEVELS)
    return f'<nav class="levels" aria-label="Courses"><a href="../" title="All courses">All</a>{links}</nav>'


def stamp(path, version, here=None):
    s = re.sub(r'\?v=\d+', '?v=' + version, path.read_text())
    if here:
        s = re.sub(r'<nav class="levels".*?</nav>', bar(here), s, flags=re.S)
    path.write_text(s)


def course(key, version):
    name, line, extra = COURSES[key]
    extras = ''.join(f'<script src="../js/{x}.js?v={version}"></script>\n' for x in extra)
    return f'''<!DOCTYPE html>
<html lang="en-SG" data-edition="classic">
<head>
<meta charset="utf-8">
<title>Better {name} Computing</title>
<meta name="description" content="Better {name} Computing for students in Singapore. {line}">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#17325c">
<link rel="icon" href="../img/otah.webp">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bagel+Fat+One&family=Figtree:ital,wght@0,400;0,600;0,800;1,400&family=JetBrains+Mono:wght@400;700&family=Source+Serif+4:opsz,wght@8..60,600;8..60,700&display=swap">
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
  <div><b>Better {name} Computing</b><p>{line} Characters and scenes were made with Canva for this site. Your progress stays in this browser and is never sent anywhere.</p></div>
  <p id="foot-links"></p>
</footer>
<div id="live" class="sr" aria-live="polite"></div>
<script src="level.js?v={version}"></script>
<script src="../js/core.js?v={version}"></script>
<script src="../js/widgets.js?v={version}"></script>
<script src="../js/python.js?v={version}"></script>
<script src="topics.js?v={version}"></script>
<script src="../js/classic.js?v={version}"></script>
<script src="paper.js?v={version}"></script>
<script src="../js/classic-more.js?v={version}"></script>
{extras}<script src="../js/exam.js?v={version}"></script>
<script src="story.js?v={version}"></script>
<script src="../js/saga.js?v={version}"></script>
<script src="../js/sub.js?v={version}"></script>
</body>
</html>
'''


if __name__ == '__main__':
    if len(sys.argv) != 2 or not sys.argv[1].isdigit():
        sys.exit(__doc__)
    V = sys.argv[1]
    for k in COURSES:
        (ROOT / k / 'index.html').write_text(course(k, V))
    for k in ('g0', 'g3'):
        stamp(ROOT / k / 'index.html', V, k)
    stamp(ROOT / 'index.html', V)
