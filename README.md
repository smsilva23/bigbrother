# Big Brother

A single page for NFC tags. Each scan or refresh unlocks a lock, then shows one result: `+1 point!`, `-1 point!`, or `Empty lock... better luck next time!`

## Run locally

```bash
npx serve . -l 4288
```

Open the URL printed in the terminal.

## Odds

Edit the three weights in `odds.js`. Equal numbers mean equal odds.

A tag can also carry odds in its URL, for example `?plus=5&minus=2&miss=3`.

Preview one result with `?force=plus`, `?force=minus`, or `?force=miss`.

## NFC

Write the hosted page URL onto every tag. Each new scan loads the page again and draws a new result.
