# How this website works and how to change it

> For Erik, Emil and any AI assistant working in this repository. Read all of it before changing anything.
> The people who own this site are not necessarily software engineers: explain what you do in plain words.

## The one thing to know: there are two copies of the site
| Copy | Where | Who changes it |
|---|---|---|
| **The source** | `cluring-site`, a private folder on Emil's PC (not on GitHub) | Emil and his AI |
| **This repository** (the public copy) | GitHub `EmilHermanssonOnGit/cluring-site`, branch `main` | Erik and his AI, through pull requests |

GitHub Pages serves **this** repository's `main` branch as the live site: <https://emilhermanssonongit.github.io/cluring-site/>.
Whatever is merged into `main` is online about a minute later.

Emil publishes from the source with a tool (`tools/publish.py`) that **replaces the whole content of this repository**
with a fresh build. Before it does that, it checks GitHub: if `main` has changes that are not in the source yet (for
example Erik's), it stops, and Emil's AI copies those changes into the source first. So Erik's changes are safe, as long
as they are **merged into `main`** (a change that sits only on an unmerged branch is not seen).

## How Erik (or his AI) changes the site
1. Make a branch, change the files, open a pull request into `main`, merge it. (This is how the racing page arrived on
   2026-12-11, and it worked.)
2. Check the live site a minute later.
3. **Tell Emil what you changed** (one line is enough: "racing page: new pictures"). Then his next publish brings it into
   the source on purpose instead of having to discover it.

Never force-push, never rewrite `main`'s history, never delete other people's files.

## What the files are
This repository is the *built* site: plain HTML, CSS and one script, no framework, no build step needed here.

| Path | What |
|---|---|
| `index.html` | The front page: both games side by side (racing left, adventure right) |
| `racing/index.html` | The racing game's page (Erik's) |
| `adventure/index.html` | The adventure game's page (Emil's) |
| `about/`, `privacy/`, `coming-soon/`, `press/`, `404.html` | The other pages |
| `assets/css/site.css` | All the styles. Colours and fonts are the variables at the top |
| `assets/js/site.js` | The few things that need script (videos play only on screen, the top bar, the gallery, the under-construction notice) |
| `assets/img/`, `assets/video/` | Pictures and videos. Racing files start with `racing-` or live in `assets/img/r/` |
| `assets/fonts/` | Fonts (SIL Open Font License, licence texts beside them) |
| `README.md`, `AGENTS.md`, `CLAUDE.md` | These notes. They are rewritten by Emil's publish tool: to change them, ask Emil (or edit them, and tell him) |

### Things that are the same on every page
The top bar (logo, menu, icons), the footer, and the under-construction notice are copied into **every** HTML page. In
the source they exist once and the build copies them in. So:
- To change something on **one page** (text, pictures, a video): just edit that page. Fine.
- To change something that is on **every page** (the menu, the logo, the footer, the notice): ask Emil, because in the
  source it is one file and his build would otherwise undo your change.

### Videos
Each video comes in two sizes (720 and 1080) and two formats (`.mp4` first, then `.webm`) plus a poster `.jpg`; copy the
pattern of an existing `<video>` on the racing page. Keep videos silent and short, and files small (this site is served
from GitHub, which dislikes files over about 50 MB).

## Rules for the site
- No cookies, no tracking, nothing loaded from other websites (no Google Fonts, no analytics, no embedded players).
- Everything must work on a phone. Check the page in a narrow window.
- Only pictures and videos captured from our own games, and fonts or code we are allowed to use. Nothing downloaded from
  the internet without checking its licence.
- The site is **under construction until the launch in Q1 2027**: keep the notice until then.
- Do not name the company "Cluring Studios AB" until it is registered; then add its name, organisation number, city and
  a contact email to the footer (ask Emil, it is on every page).
