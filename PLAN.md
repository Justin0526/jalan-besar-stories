# Plan: Chapter Festival demo

What this prototype has to do, and how it's built.

## Goal

A clickable demo that someone can finish in about 3 minutes. They pick a persona, walk a real Jalan Besar route, compare then and now at each stop, make something at a local shop, and see how the story continues after the festival.

It's a demo, not a product:
- Only the successful path. No error screens, accounts, settings or backend.
- Anything not on screen is faked: no GPS, no live camera, no booking.
- The "AR" view is simulated: a view of the spot today with a 1950s illustration on top.
- The Making Station is **hands-on, in real life**. The phone doesn't replace it (see below).

Place names are used to make the route feel real. No partnership with any business is implied.

## Features shown

| Feature | Where it appears |
|---|---|
| Chapter Festival (one era per edition) | Home: Chapter 3 open, past chapters, next chapter teased |
| Persona Play | Meet Ah Hock, a fictional 1950s hardware shop apprentice, with a costume guide |
| AR story route | 5 stops: Street View preview, then a then/now view you can drag |
| Making station | Go into a local hardware shop and stamp your name into a real metal tag by hand. The app guides you in and keeps a digital copy |
| Recap | Shareable chapter card |
| After the festival | Year-round story stops, Youth Story Crew sign-up, next festival teaser |

## Screens (one straight path)

1. Splash
2. Home (chapter carousel)
3. Meet Ah Hock
4. Route map
5. For each stop:
   - 5a. Head there (Street View)
   - 5b. Then/now view
   - 5c. Story card
6. Making Station (replaces 5b and 5c at stop 3):
   - 6a. Step inside: what you'll make and how, then "I'm done making"
   - (the making itself happens by hand in the shop, off the phone)
   - 6b. Your tag: type what you stamped and see a digital copy for your recap
7. Recap card
8. The story doesn't end here

Rules: one main button per screen, and a back arrow at the top left.

## Making Station: real vs phone

| | In real life | In the demo |
|---|---|---|
| Going in | The shopkeeper welcomes you to the workbench | Screen 6a explains what you'll make |
| **The making** | **You stamp a real metal tag by hand** | **Not on the phone.** The presenter explains it happens in the shop |
| Afterwards | You keep the real tag | Screen 6b saves a digital copy for the recap card |

The station exists to bring people into a local business for a real, hands-on heritage skill. The app supports that; it doesn't turn it into a phone game.

## Requirements

- Runs on iPhone, Android and a laptop or projector from the GitHub Pages link.
- Portrait phone layout, with a phone frame on desktop.
- All text and stop data are in `js/content.js`, so editing the words never needs a code change.
- The then/now divider works with finger, mouse and arrow keys.
- On the then/now screen, Street View is frozen so the drag moves the divider. A photo can replace it per stop (`nowPhoto`).
- If Street View can't load, a photo (or a plain card) shows instead.
- Animations are smooth (only `transform`/`opacity`) and respect reduced-motion settings.
- Tap targets are at least 44 px, and inputs are at least 16 px text.
- No console errors.

## Look and feel

"Heritage zine meets modern app":
- Colours: cream paper, ink, deep teal, terracotta and brass.
- Type: serif headings and sans-serif body text.
- Details: shophouse line drawings and Peranakan-tile patterns.
- All design values are CSS variables in `css/tokens.css`.

## Tech

- Plain HTML, CSS and JavaScript modules. No framework and no build step.
- Hash routing: every screen has its own URL (e.g. `#/stop/2/ar`).
- One state object, kept for the browser session.
- One file per screen in `js/screens/`, and reusable parts in `js/components/`.
- Hosted on GitHub Pages.

## Build order

1. ~~Skeleton: all 8 screens, golden path working, deployed~~ (done)
2. ~~Polish one stop fully (stop 2)~~ (done; story text still in review)
3. ~~Copy the pattern to stops 1, 4 and 5~~ (done; story text still in review)
4. ~~Making Station: add the 6a "Step inside" screen, then polish the 6b digital tag~~ (done)
5. ~~Recap and final screen polish~~ (done)
6. ~~Splash, map animations, illustrations~~ (done)
7. Test on real phones and fix anything that breaks the path

## Done when

- [ ] The full path runs on an iPhone and an Android phone from the live link.
- [ ] The same path works on a laptop for the projector.
- [ ] The then/now view, stop stamp, digital tag and recap card animate smoothly.
- [ ] A viewer can tell that the Making Station is hands-on in the shop, not a phone activity.
- [ ] Editing `content.js` changes text and stops without code changes.
- [ ] No console errors.
