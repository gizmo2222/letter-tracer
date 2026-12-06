# Tools

Test tools for the Playwright suite. Run them from the repo root.

| Script | Purpose | Example |
|---|---|---|
| `coverage.mjs` | Runs the suite with V8 coverage and lists the script lines and functions no test reached | `npm run coverage` |
| `balance.mjs` | Balance run: traces all 52 letters and 10 digits in both modes at phone, tablet and desktop sizes and four letter sizes with good, wobbly, shifted, reversed, partial, overshooting and scribbled traces (about 43,000 scenarios, 6 minutes), writes every outcome to `--out`, checks the rules in `tests/scenarios.mjs` and lists the letters that star least often. Exits 2 when a rule breaks | `node tools/balance.mjs --out $env:TEMP\lt-balance.json --only phone --sizes 0,6 --modes blocks` |
| `mutate.mjs` | Applies each mutant in `mutants.json` to a scratch copy of `index.html`, runs the suite there, and lists the mutants no test caught | `node tools/mutate.mjs --work $env:TEMP\lt-mutants` |
| `csp-hash.mjs` | Checks that the SHA-256 in `index.html`'s Content-Security-Policy meta matches its inline script (exit 1 if not); `--fix` rewrites it (`--dry-run` shows only); exports `withCspHash(html)`, which `mutate.mjs` uses | `node tools/csp-hash.mjs --fix` |
| `mutants.json` | The mutants: a find text that must match `index.html` once, and its replacement | (data for `mutate.mjs`) |
| `screens.mjs` | Screenshots every screen (main, lower case, Blocks, half traced, picker, themes, celebrate, retry, each theme, smallest and largest size) at phone, small phone, landscape phone, tablet and desktop sizes, for the UI review | `node tools/screens.mjs --out $env:TEMP\lt-screens --only phone,tablet --states main,grid` |

`mutate.mjs` takes `--dry-run` (only checks each mutant matches once), `--only M1,M2` and
`--json out.json`. It exits 3 when a mutant survives. It empties `--work` before each run, so it only takes
a folder that is new, empty, or one it made before (it leaves a `.lt-mutate-work` marker there); a folder that
holds or sits inside the repo is refused. A folder used before that marker existed is refused: give a new one. A full run takes about half an hour.
`balance.mjs` reads nothing but `index.html` and writes only `--out`; same `--seed`, same traces. Each
rule it checks has a fast guard in `tests/balance.spec.mjs` at the sizes where it once broke.

When you edit a line a mutant targets, update its `find` text; `tests/tools.spec.mjs` fails until you do.
