# How Ah?

A computing journey through everyday Singapore, for secondary school learners. "How ah?" is Singlish for "how does it work?"

Kaya, 13, and Otah the otter open up ten ordinary places, from a kopitiam to a durian stall, to see the computing inside. Each stop has a picture to explore, two activities, a Python lab, a values question and something to try at home.

Teachers: the pathway, the syllabus map (SEC G1 to G3, IB) and what is not covered yet are on the site's **Teachers** page.

## Run it

There is no build step and nothing to install.

```
python3 -m http.server
```

Then open http://localhost:8000. Python labs download [Pyodide](https://pyodide.org) from a CDN the first time, so they need an internet connection.

## Where things are

| Path | What it holds |
| --- | --- |
| `content/stations.js` | The ten stops: all text, labs, questions and links |
| `content/guide.js` | The Tomorrow line, pathway, values, syllabus map and gaps |
| `js/sims-a.js`, `js/sims-b.js` | The working models |
| `js/widgets.js` | Shared activities: sort, match, guess, heart check |
| `js/python.js` | The Python editor and runner |
| `js/app.js` | Pages, map and navigation |
| `img/` | Illustrations made in Canva for this site |

## Add a stop

1. Add an object to `STATIONS` in `content/stations.js`, copying the shape of an existing stop.
2. Add `img/<id>.jpg` (1280 by 853) and `img/<id>-s.jpg` (480 by 320).
3. Pick a model that exists, or write a new one in `js/sims-b.js`.
4. Set `at`, its position on the map, and extend the matching line in `js/app.js` if needed.
5. Raise the `?v=` number in `index.html` so browsers fetch the new files.

## Privacy

Progress and reflections stay in the learner's own browser. The site has no accounts and no tracking. Fonts load from Google Fonts and Python from the jsDelivr CDN, so those two services receive ordinary web requests.
