# Overhaul findings

| id | file:line | what | status | reason |
|---|---|---|---|---|
| P1-1 | .github/workflows/deploy.yml:3 | The workflow deploys `index.html` to the live site on every push to `main`, while the overhaul brief says the site is deployed from the separate `metacrystal-site` repo. Two deploy paths may disagree; which one is real, and whether this workflow should stay, is Nick's call. | deferred | needs-nick |
