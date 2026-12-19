# Big Brother

A single page for NFC tags. Each scan or refresh unlocks a lock, then shows one result: `+1 point!` or `Empty lock... better luck next time!`

## Run locally

```bash
npx serve . -l 4288
```

Open the URL printed in the terminal.

## Odds

Edit the two weights in `odds.js`. Equal numbers mean equal odds.

A tag can also carry odds in its URL, for example `?plus=3&miss=1`.

Preview one result with `?force=plus` or `?force=miss`.

## NFC

Write the hosted page URL onto every tag. Each new scan loads the page again and draws a new result.
