# Chapter Festival · Jalan Besar (demo prototype)

A clickable demo of a heritage placemaking idea for Jalan Besar, Singapore: walk a real route as a 1950s character, compare then and now at each stop, make something at a local shop, and get a recap card.

School project prototype. Not a real service; everything off-screen is faked.

Live: https://justin0526.github.io/jalan-besar-stories/

What it has to do and how it's built: [PLAN.md](PLAN.md)

## Editing text

All story text, stops and Street View links are in `js/content.js`. Anything in `[square brackets]` is a placeholder still to be written. You don't need to touch any other file to change the words.

## Running locally

Open the folder with any static server (for example the VS Code "Live Server" extension). Opening `index.html` directly from disk won't work, because the code uses JavaScript modules.

## Debugging on a phone

Add `?debug` to the link to get an on-screen console.
