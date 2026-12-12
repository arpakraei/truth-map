# Truth Map (نقشه‌ی حقیقت) — v2: the journey

A journey for people who feel lost and are looking for meaning. It starts with Zoroaster and
follows sourced clues, person to person, to today. Each station has one short truth, one optional
one-minute practice, and signs to the next station. Every clue shows its type, source and
confidence (strong / medium / weak). The last station is the seeker: only someone who walked the
whole path can write their own truth and light a dot on the map.

Story and decisions: Project docs `claude/truth-map-story.md`, stations: `claude/truth-map-stations.md`.

## Run

```bash
npm install
cp .env.example .env.local      # set ADMIN_PASSWORD (for /admin moderation)
npm run dev                     # http://localhost:3000
npm test                        # journey rules + data integrity
```

Needs Node 22.13+ (built-in `node:sqlite`). Seekers' truths are stored in `data/truthmap.db`.

## Pages

| Page | What |
|---|---|
| `/` | World map: stations, clue lines (solid = document, dashed = debated, dotted = shared idea/legend), seekers' dots. Start / continue. |
| `/journey/<id>` | One station: truth, optional practice, signs with source + confidence. |
| `/journey/you` | Final station: write your truth, pick your city, light your dot. |
| `/help` | Always linked: "if you feel really bad" — talk to a real person. |
| `/admin` | Hide spam/harmful dots (nothing is deleted). |

## Light by design (no procrastination pressure)

No accounts until the end, no streaks, no notifications, no points. Progress lives in the
seeker's browser (`localStorage`). After 2+ days away: "welcome back, continue from here".

## Editing the journey

All stations and clues are in `lib/stations.mjs`. `npm test` checks every clue points to a real
station, has an https source and a known confidence, and every station is reachable.

## Limits

- "Walked the whole path" is checked on the server by the path's shape, not proven: a determined
  person could script it. `/admin` moderation is the backstop.
- Moving to Supabase/Postgres: rewrite `lib/db.mjs` (one table). Needed for Vercel hosting.
