# Imposter

A pass-the-phone party game that installs to your Home Screen and works offline. Plain HTML, CSS and JavaScript, with no build step.

## Files

| File | What it does |
|---|---|
| `index.html` | The whole game |
| `sw.js` | The service worker: a small script the browser keeps, which serves the game with no internet |
| `manifest.webmanifest` | The app's name, icon and colors for the Home Screen |
| `fonts/`, `icons/` | Bundled so nothing loads from another site |

## Changing the game

1. Edit the files.
2. **Add 1 to `VERSION` at the top of `sw.js`.** Without this, phones that already have the game never see your change.
3. If you added or renamed a file, update the `FILES` list in `sw.js` too.
4. Commit and push. Phones show "Update ready" on the setup screen the next time they open the game online.

## Running it on a computer

Service workers don't run from a double-clicked file, so start a small local web server in this folder:

```
python3 -m http.server 8000
```

Then open http://localhost:8000. To see your edits right away, turn on "Bypass for network" in Chrome's DevTools, under Application, then Service workers.

## Sharing an address with other apps

Every GitHub Pages site on one account shares the same browser storage. This app only uses the `localStorage` key `imposter-v1` and caches starting with `imposter-`. Never call `localStorage.clear()`, because it would wipe the other apps too.

Fonts: Inter and Barlow Condensed, both under the SIL Open Font License (see `fonts/`).
