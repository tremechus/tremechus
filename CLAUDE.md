# tremech.us

Trevor Croft's personal site: React + Vite, deployed to GitHub Pages on every
push to `main`. See README.md for commands.

## Where content lives

All words on the page come from the data files in `src/data/`. Change content there, not in
components.

- `src/data/accomplishments.js`: the Accomplishments bookshelf. `shelves` is a
  list of `{ label, books }`; each book is one accomplishment. The template and
  field notes are at the top of the file. `bookKinds` holds the legend and
  labels for the three kinds of book.
- `src/data/terminal.js`: the terminal's pretend files. `ls` lists them,
  `ls -a` adds hidden ones (easter eggs), `cat <file>` prints one. A file has
  `text`, or `show` for a built-in view (`stack`, `bio`, `barcode`). Also the
  `startup` command and `jokes` (replies to commands like `sudo`).
- `src/data/profile.js`: name, headline, bio, focus areas, links, `stack`
  (tech and skills shown in the terminal panel, from the resume's skills
  section), and `career` (the Timeline section, sorted by year on the page).

After any content change, run `npm run check`. It fails on unknown fields,
missing `spine`/`title`, bad `kind` or `size`, and duplicate spines on a shelf.
The build runs it too.

## Writing books

- `spine`: short, under ~18 characters ("10x+ queue", "0 → 500k users").
  Long spines still fit (the book grows taller) but look odd.
- `kind`: `hand` = built by hand (green), `ai` = AI-amplified (blue),
  `arc` = built by hand, then amplified with AI (green-to-blue). An `arc` book
  should have `ai` text describing the AI chapter.
- `size`: 1 to 3, spine thickness. Use 3 for the biggest work.
- `result`: lead with a number and its baseline when there is one.
- Accomplishments from employers describe patterns and outcomes, not
  proprietary internals.

## Sources

- Resume content lives in `../resume` (`content.toml`, output in `output/`).
  It is the source for most accomplishments and the Timeline.
- Never read Reflex, Inc. repositories for details (see the global rules);
  Trevor supplies those details directly.

## Code map

- `src/components/TerminalPanel.jsx`: the terminal: commands, and the
  `stack`, `bio` and `barcode` views (the barcode is real, scannable Code 39).
- `src/components/Bookshelf.jsx`: shelves, spines, and the open/close animation
  (timings are constants at the top).
- `src/components/Timeline.jsx`: the Timeline section.
- `src/data/checkContent.js` and `scripts/check-content.js`: the content check.
- `src/styles/App.css`: all styles, one block per section.
- `src/backgrounds/`: background effects; `Sparks.jsx` lists which elements spark.
