# Trench 🔱

A daily word game about the distance between the obvious and the obscure.

There are two modes:

- 📅 **Daily dive**: seven categories a day, the same for everyone. One attempt per day, with streaks and a shareable result.
- ∞ **Infinite dive**: an endless stream of categories. Keep going as long as you like, then **surface** to bank the run. Your deepest run, longest run and best average are tracked. A run is saved as you go, so you can close the tab and resume later.

For each category you give **two answers**:

- ☀️ **The shallows**: the answer everybody says (e.g. *apple* for "Name a fruit")
- 🦑 **The deep**: the answer nobody says (e.g. *jabuticaba*)

Every answer sits at a depth in a real-world ocean profile: the Sunlight, Twilight, Midnight, Abyssal and Hadal zones, from 0 m down to the 10,935 m floor of the Challenger Deep. Common answers float near the surface; obscure ones sink. **Your score is the distance between your two answers**, up to about 11 km per category and roughly 75 km per day.

## Playing locally

It's a static site with no build step and no dependencies.

```sh
npm start          # python3 -m http.server 8080
# open http://localhost:8080
```

Opening `index.html` directly from disk also works.

## Deploying

Every push to `main` deploys to GitHub Pages through `.github/workflows/deploy.yml`. The workflow runs the tests, builds the site with `scripts/build-site.sh` (which copies only `index.html`, `css/` and `js/` into `_site/`), and publishes it. A failing test blocks the deploy. You can also run it by hand from the Actions tab (**Deploy to GitHub Pages → Run workflow**).

Pages must use **GitHub Actions** as its source (Settings → Pages → Build and deployment). To deploy elsewhere, run `npm run build` and upload `_site/` to any static host.

## Tests

```sh
npm test
```

The tests check the answer charts (no spelling maps to two answers, every zone is populated, depths are ordered), answer matching (aliases, accents, plurals, typos), scoring, daily puzzle selection, infinite-mode draws and share text.

## How it works

| File | What it does |
| --- | --- |
| `js/engine.js` | Pure game logic: normalising and matching answers, depth calculation, scoring, daily selection, share text. Runs in the browser and in Node. |
| `js/data-1.js`, `js/data-2.js` | The depth charts: 35 categories, about 5,600 answers. |
| `js/app.js` | UI: screens, timer, reveal animation, results, stats, the animated ocean background. |
| `css/style.css` | All styling. |

### Depth charts

Each category is five `;`-separated lists, one per ocean zone, from shallowest to deepest. Within a zone, answers are listed from most to least common, and `|` separates accepted spellings (the first one is shown):

```js
{
  id: 'fruit', emoji: '🍉', prompt: 'Name a fruit',
  zones: [
    `Apple; Banana; Orange; ...`,         // Sunlight   0 – 200 m
    `Cherry; Peach; Kiwi|Kiwifruit; ...`, // Twilight 200 – 1,000 m
    `...`,                                // Midnight   1 – 4 km
    `...`,                                // Abyssal    4 – 6 km
    `Jabuticaba; Miracle fruit|Miracle berry; ...`, // Hadal 6 – 10.9 km
  ],
}
```

Each answer's depth comes from its position: answers are spaced evenly through their zone. To add a category, append an object to either data file and run `npm test`.

The rankings are hand-estimated, not crowd-sourced. A natural next step is a small backend that logs real answers, so depths can come from how often players actually give them.

### Daily selection

Dive #1 was 29 Nov 2026. Each day takes the next seven categories from a seeded shuffle of all categories. Every category is used once before any repeats, and the order is reshuffled each cycle. The day changes at local midnight. Progress, streaks and stats are stored in `localStorage`. In both modes the round timer keeps running across reloads and trips back to the home screen, so neither buys extra time.

### Infinite mode

Categories are drawn at random, never repeating any of the last 12 (`drawCategory` in `engine.js`). A run is ranked as if it were a 7-category day at the same average gap, so long runs and daily dives share one rank ladder.

### Rules worth knowing

- Both answers must be on the chart and must be different things; otherwise the category scores 0.
- Matching ignores case, accents, punctuation and a leading "the", and accepts plurals and small typos: 1 edit for words of 5 to 8 letters, 2 edits for 9 or more.
- Distance is absolute. If your "deep" answer turns out shallower than your "shallow" one, you still get the gap.
