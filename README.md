# Letter Tracer

A letter-tracing app for young children. One HTML file, no build step, no server code. Works with a finger on a phone or tablet, or with a mouse.

Live at **[metacrystal.com/letter-tracer.html](https://metacrystal.com/letter-tracer.html)**.

Every letter is free. No ads, nothing to buy, no account, and nothing you do is sent anywhere: settings are kept in the browser's localStorage on the device, and the page's Content-Security-Policy blocks every connection. The letter picker says so in one line.

## How it plays

Pick a letter (tap the big letter at the top, or use ◀ ▶), then trace it. Numbers 0-9 are a third set, after capitals and small letters, and trace the same way. A star and confetti mean the letter was traced well.

**Lines mode** (default) teaches the strokes:

- The stroke to trace now is highlighted. A pulsing dot marks where it starts (numbered when the letter has more than one stroke) and an arrow shows which way to go.
- A stroke only counts when it's traced from its start in the right direction. Starting at the wrong end, or jumping into the middle, does nothing.
- When a stroke is done, the next one lights up. Finishing the last stroke finishes the letter.

**Blocks mode** shows a solid letter to colour in. The letter is done when about 80% of it is coloured.

**Staying on the line matters.** Ink on the letter is drawn in the theme's "on" colour, ink off it in the "miss" colour. The star is judged when the finger lifts. If the letter is finished but less than 70% of the ink landed on it, there's no star: the app says "Stay on the line!" (or another nudge) and gives a fresh letter. Scribbling over the whole screen never earns a star.

## Controls

| Control | What it does |
|---|---|
| **Aa / aA / 12** | Cycle capital letters, small letters and numbers 0-9; each set keeps its place |
| 🎨 | Colour theme: Night, Paper, Chalk, Candy |
| ◀ ▶, or tap the letter | Change letter (or number) |
| **Trace it** (in the letter picker) | Type your child's name or a word (letters only, up to 12) and they trace it letter by letter, capitals and small letters as typed (from the numbers set too: a word leaves it). ◀ ▶ move within the word, a star moves on to the next letter, and the last one says "You wrote ...!". Picking a single letter leaves the word; an empty box forgets it |
| **− / +** | Make the letter smaller or bigger (the drawing scales with it) |
| **Lines / Blocks** | Switch mode |
| **Clear** | Start the letter again |

The theme, case or numbers set, mode, size, current letter, current number, word and star count are saved in the browser and come back next visit. Rotating a tablet or resizing the window keeps what's been drawn.

## Tuning

The constants at the top of the script:

| Constant | Default | Meaning |
|---|---|---|
| `ACCURACY_MIN` | 0.70 | Share of the ink that must be on the letter for a star (a fat Blocks letter fills up to 60% of its box) |
| `STROKE_DONE` | 0.85 | Lines mode: share of a stroke to trace, in order, to finish it |
| `COVER_THRESHOLD` | 0.80 | Blocks mode: share of the letter to colour in |
| `BUCKETS_PER_LETTER` | 25 | Blocks mode: coverage buckets across the letter's size; the brush counts at most `STROKE_CSS` round the finger |
| `ORDER_SLACK` | 3 | Lines mode: how far ahead of the finger a point may still count (absorbs wobble) |
| `DETECT_RADIUS` | 25 | How close (CSS px) to the line counts as on it, at most |
| `DETECT_SHARE` | 0.09 | ...and at most this share of the letter's size, so small letters stay strict |
| `DETECT_MIN` | 12 | ...but never under this (CSS px) |

## Letter shapes

Each letter is an SVG path in a 0–100 square (`PATHS_UC`, `PATHS_LC`, and `PATHS_DG` for the numbers, drawn by hand in school stroke order). Each `M` starts a new stroke, and the strokes are traced in the order and direction they're written, so **the path data is the stroke order**. To change how a letter is taught, reorder its sub-paths or reverse a stroke's points.

**Changed 6 Dec 2026:** 13 letters now follow the order every school scheme we read agrees on (Little Wandle, Handwriting Without Tears, Zaner-Bloser, Neuhaus): E F I M N T Y start with the stem or from the top (no stroke goes up an arm), d and q draw the round part before the stick, i and j put the dot last, and u ends with a down stroke. G is unchanged: schemes differ on its bar. Visitors with settings saved before then see a one-time note above the letter, dated, until they press OK (`shapes` in the saved settings, `SHAPES_VERSION` in the script); new visitors never see it. The evidence is in `docs/research/check.md` (C1).

## Content-Security-Policy

`index.html` carries a CSP meta tag that allows only its one inline script, named by SHA-256 hash, and forbids inline event handlers (buttons are wired with `addEventListener` in `init`). Any edit to the script changes the hash, and the browser then blocks the whole script. After editing the script, update the hash:

```powershell
node tools/csp-hash.mjs --fix
```

Without `--fix` it only checks and exits 1 on a mismatch (a test does the same).

## Deploy

`.github/workflows/deploy.yml` uploads `index.html` to `metacrystal.com/letter-tracer.html` over SFTP on every push to `main`, or from **Run workflow** on the Actions tab (from `main` only). The upload waits for a `test` job that runs `npm test`, so a failing suite stops the deploy. It uses the `SFTP_USER` and `SFTP_PASSWORD` repo secrets, and the server's SSH host keys are pinned in `.github/known_hosts` (refresh with `ssh-keyscan metacrystal.com` if the host ever changes them).
