# tremechus

Source for [tremech.us](https://tremech.us), a small React site built with [Vite](https://vite.dev).

## Development

```sh
npm install
npm run dev       # local dev server
npm run build     # production build to dist/
npm run preview   # serve the production build locally
npm run check     # check the content files for mistakes
```

## Customising

- `src/data/profile.js`: bio, links, tech and skills (the terminal panel) and
  the Timeline entries.
- `src/data/accomplishments.js`: the Accomplishments bookshelf.
- `src/data/terminal.js`: the terminal's files (`ls`, `cat`, hidden files for
  `ls -a`) and joke replies.

Each file starts with a copy-paste template. To add a book, copy the template
into a shelf's `books` list and fill it in; only `spine` and `title` are
required. `npm run check` catches typos and missing fields, runs before every
build (so a broken entry can't deploy), and reports in the browser console
during `npm run dev`.

- `src/backgrounds/`: swappable background effects, one file each. Pick the
  default with `background` in `profile.js`, or try one per visit with
  `?bg=sparks`, `?bg=constellation` or `?bg=none`.

## Deployment

Every push to `main` is built and deployed to GitHub Pages by
`.github/workflows/deploy.yml`. The custom domain comes from `public/CNAME`.

Built with AI assistance under my guidance.
