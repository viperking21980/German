# Wortkarten — German learning hub (A1 → C1)

A personal, all-in-one German study app. Five tabs, one focused tool, no bloat:

- **Words** — Anki-style spaced repetition (SM-2) over the official
  Goethe-Institut Wortlisten (A1–B1), every card with real example sentences.
- **Verbs** — conjugation trainer for the highest-value (mostly irregular)
  verbs across Präsens, Präteritum and Perfekt, levels A1–C1.
- **Articles** — der/die/das gender trainer for high-frequency nouns, A1–C1.
- **Grammar** — a structured reference of the core grammar for every level
  A1→C1, in the order it's normally taught.
- **Levels** — the official CEFR "Can-Do" checklists: exactly what you should be
  able to do (listening, reading, speaking, writing) and which grammar you
  should master at each level.

Plus **free German pronunciation** on every word and sentence (browser speech,
no account needed) and optional **cloud sync** so progress follows you across
devices.

---

## A note on "official" and on C1

There is no single official Goethe word list for B2 or C1 — Goethe only
publishes closed lists for **A1, A2 and B1**. This app ships those three, with
human-translated, native-speaker-proofread example sentences. So finishing all
three gets you the full *certified* Goethe vocabulary up to **B1**, which is the
honest claim. (B2/C1 vocabulary is "open" and only ever comes from frequency
corpora, not an official list — see "Adding B2/C1" below if you want to extend
it.)

Card counts in this build:

| Level | Cards | Source |
|-------|-------|--------|
| A1 | ~740  | Goethe A1 Wortliste |
| A2 | ~1215 | Goethe A2 Wortliste |
| B1 | ~2866 | Goethe B1 Wortliste |
| **Total** | **~4821** | 7,200+ example sentences |

---

## Run it locally

You need [Node.js](https://nodejs.org) 18+ installed.

```bash
npm install
npm run dev
```

Open http://localhost:3000. That's it — with no configuration it saves your
progress in the browser (localStorage). Good enough for a single device.

To make a production build:

```bash
npm run build
npm start
```

---

## Optional: cloud sync with Supabase

This lets your progress follow you across devices/browsers.

1. Create a free project at https://supabase.com.
2. In the dashboard, open **SQL Editor → New query**, paste the contents of
   `supabase_schema.sql`, and run it. This creates the `progress` table.
3. In **Project Settings → API**, copy the **Project URL** and the **anon
   public** key.
4. Copy `.env.local.example` to `.env.local` and paste those two values:

   ```
   NEXT_PUBLIC_SUPABASE_URL=https://yourproject.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
   ```
5. Restart `npm run dev`. The top-right indicator now reads **"Cloud sync."**

> The app uses a random per-browser `device_id` (no login). Simple and private
> enough for personal use. If you want real accounts, add Supabase Auth and
> swap `getDeviceId()` for the logged-in user id in `lib/storage.js`.

---

## Backups (export / import)

At the bottom of the app there's a **Backup** bar:

- **Export progress** — downloads a small `wortkarten-backup-progress-DATE.json`
  with everything you've learned (which cards, intervals, ease, due dates).
- **Full export** — same, but also bundles the whole word deck, so the file is a
  completely self-contained copy (~1 MB).
- **Import / Restore** — pick a backup file to restore. With cloud sync on, it
  writes the progress back into Supabase (in batches) as well as this device, so
  your restore is permanent. You'll be asked to confirm before anything is
  overwritten.

Because you're on cloud sync, your progress already lives on Supabase — the
export is an extra safety net (e.g. before hitting "reset", or to move to a
different Supabase project).

## Which Supabase key to use

Supabase now shows several key types. Use the **Publishable** key
(`sb_publishable_…`) for `NEXT_PUBLIC_SUPABASE_ANON_KEY` — it's the browser-safe
key and replaces the older "anon public" JWT (which also still works). **Never**
put the **Secret** / **service_role** keys in this app or in any frontend env
var; those bypass security rules and are server-only.



1. Push this folder to a GitHub repository.
2. Go to https://vercel.com → **Add New → Project** → import the repo.
3. If you set up Supabase, add the two environment variables
   (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`) in the Vercel
   project's **Settings → Environment Variables**.
4. Click **Deploy**. Vercel auto-detects Next.js — no other config needed.

Every `git push` redeploys automatically.

---

## Rebuilding the word data

The deck lives at `public/words.json`. To regenerate it from the source Goethe
lists (e.g. after editing the parser):

```bash
cd scripts
# downloads of the three source lists are documented at the top of build_words.py
python3 build_words.py
cp words.json ../public/words.json
```

### Adding B2 / C1

`scripts/build_words.py` is written to be extended. To add higher levels, point
it at a frequency-based source such as the
`Mohith-akash/german-frequency-deck` repository (A1–C1, 5009 words with Goethe
level badges), add a `parse_b2()` / `parse_c1()` function in the same shape as
the existing parsers, and append `"B2"`/`"C1"` to the `LEVELS` array in
`app/page.js`. Be aware those higher-level entries use machine translation, so
they're useful but not "official" the way A1–B1 are.

---

## How the scheduling works (`lib/srs.js`)

- New cards start with ease 2.5.
- Grading **Again / Hard / Good / Easy** updates the interval and ease per SM-2.
- "Again" cards reappear later in the same session and reset their streak.
- Due cards (interval elapsed) are pulled into the queue first; then up to 20
  new cards per session are introduced. Change `NEW_PER_SESSION` in
  `app/page.js` to taste.

---

## Sources & credit

- Goethe-Institut Wortlisten (A1/A2/B1), the official PDFs on goethe.de.
- Open Anki decks that transcribed and translated those lists:
  `patsytau/anki_german_a1_vocab`, `codersasank/ankideck-german-a2-wordlist`,
  `codersasank/ankideck-german-b1-wordlist`.

Built for personal study.
