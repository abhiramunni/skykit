# SkyKit — Tonight's Sky, Made Simple

**Live:** https://abhiramunni.github.io/skykit/

A stargazing companion for Bengaluru: what to see in tonight's sky, in plain
words. Live Moon phase (computed, not looked up), the four December planets,
the Geminid meteor shower with a live countdown and a tap-to-count meteor
counter, a day-by-day December sky calendar, a constellation finder, dark-sky
escapes near Bengaluru, a stargazing log, and plain-words guides.

## Why this exists

The Geminid meteor shower — the most reliable shower of the year — peaks on
the night of **13–14 December 2026**, and 2026 is a gift year: the Moon is a
thin crescent that sets before the best hours, so the sky is properly dark.
Under a dark sky the peak rate is up to **150 meteors an hour**. This app
turns that one week into a plan: when to go out, where to look, what to
bring, and how to count what you see.

## Features

- **Tonight card** — Moon phase dial (computed from the synodic-month
  formula), illumination %, Moon age, and a plain-words verdict on whether
  tonight is a meteor night, a planets night, or a stay-in night.
- **Live Geminid countdown** — ticking down to the peak: Mon 14 Dec 2026,
  7:30 PM IST. Best watching 1–4 AM on the 14th, midnight–3 AM on the 15th.
- **Tonight's planets** — Venus (before dawn, south-east), Saturn (evening,
  south), Jupiter and Mars (late evening, east). Where to look, when, how
  bright, and what you need to see more.
- **December sky calendar** — 10 dated events from 9 Dec (New Moon) to
  28 Dec (Moon meets Mars): Geminid peak nights, Moon–Saturn, solstice,
  Full Cold Supermoon (23 Dec), Moon–Jupiter/Mars. Tap "Remind me" to keep
  any date on this device.
- **Meteor watch** — big tap counter ("I saw one"), save-the-night to your
  log, and an 8-item packing checklist with a progress ring.
- **Constellation finder** — Orion, Gemini, Taurus & the Pleiades, Leo,
  Ursa Major, Cassiopeia. Each card opens step-by-step star-hopping
  instructions and a tip.
- **Dark-sky escapes** — Nandi Hills, Savandurga, Chikkamagaluru, Coorg,
  with indicative drive times and what the sky looks like there.
- **Stargazing log** — log a night (date, place, what you saw, meteors),
  totals, and a consecutive-nights streak.
- **Gear guide** — eyes vs binoculars vs a small telescope, with indicative
  Indian street prices and what each one actually shows you.
- **Plain-words guides** — why stars twinkle, what a shooting star is,
  reading Moon phases, dark adaptation, city-terrace viewing, using a
  star chart.
- **Private by design** — everything (log, reminders, packing list) lives
  in this browser's localStorage. No account, no uploads. Copy summary,
  remove samples, two-tap erase-all.

## Facts used (verified 6 Dec 2026)

- Geminids: active 4–20 Dec; peak 14 Dec 14:00 UTC (7:30 PM IST); ZHR up
  to 150; radiant Gemini, highest ~2 AM; Moon 16–24% lit on peak nights
  and setting in the evening (IMO / EarthSky / timeanddate).
- New Moon 9 Dec 2026; first quarter ~17 Dec; Full Cold Supermoon
  23 Dec (exact full instant 24 Dec ~06:58 IST); winter solstice 21 Dec.
- Planets, December 2026: Venus morning star (mag −4.9 to −4.6);
  Saturn evening south (mag +0.6 to +0.7, rings ~6° from edge-on);
  Jupiter late evening in Leo near Regulus (mag −2.2 to −2.4);
  Mars brightening +0.4 to −0.1. Mercury not visible after ~5 Dec.
  (NASA JPL Horizons via Astronomy magazine / Farmers' Almanac.)
- Moon phase math: synodic month 29.530588853 days from the
  6 Jan 2000 new moon. Spot-checks: 6 Dec age 26.4d, 11% lit
  (waning crescent); 9 Dec 0%; 13 Dec 15.7%; 14 Dec 24.1%;
  17 Dec 54.7%; 23 Dec 99.0%.

## Tech

Single self-contained `index.html` (no backend, no signup). Fraunces +
Inter, warm espresso/gold editorial theme, animated canvas starfield with
occasional shooting stars, Ken Burns photography, 4-second cinematic intro
with tap-to-skip (quick on return visits), 3-step onboarding tour.

## QA

73/73 headless jsdom assertions, `node --check` OK, zero uncaught JS
errors, no pictographic emoji. One real bug caught while writing
(a copy-paste slip in the reminder button label) and fixed before publish;
one syntax slip (streak loop) caught by `node --check`.

## Files

- `index.html` — the app (publish file; photos as repo-root `.webp`)
- `skykit-hero.webp`, `skykit-flatlay.webp` — AI-generated warm-editorial photos
- `qa-test.js` — the jsdom QA suite (run: `node qa-test.js`)
- `favicon.svg` — gold crescent mark
