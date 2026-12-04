# Tools

Test tools for the Playwright suite. Run them from the repo root.

| Script | Purpose | Example |
|---|---|---|
| `coverage.mjs` | Runs the suite with V8 coverage and lists the script lines and functions no test reached | `npm run coverage` |
| `mutate.mjs` | Applies each mutant in `mutants.json` to a scratch copy of `index.html`, runs the suite there, and lists the mutants no test caught | `node tools/mutate.mjs --work $env:TEMP\lt-mutants` |
| `mutants.json` | The mutants: a find text that must match `index.html` once, and its replacement | (data for `mutate.mjs`) |
| `screens.mjs` | Screenshots every screen (main, lower case, Blocks, half traced, picker, themes, celebrate, retry, each theme, smallest and largest size) at phone, small phone, landscape phone, tablet and desktop sizes, for the UI review | `node tools/screens.mjs --out $env:TEMP\lt-screens --only phone,tablet --states main,grid` |

`mutate.mjs` takes `--dry-run` (only checks each mutant matches once), `--only M1,M2` and
`--json out.json`. It exits 3 when a mutant survives. It empties `--work` before each run, so it only takes
a folder that is new, empty, or one it made before (it leaves a `.lt-mutate-work` marker there); a folder that
holds or sits inside the repo is refused. A folder used before that marker existed is refused: give a new one. A full run takes about half an hour.
When you edit a line a mutant targets, update its `find` text; `tests/tools.spec.mjs` fails until you do.
