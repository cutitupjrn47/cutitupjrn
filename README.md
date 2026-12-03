# CUT IT UP J R N — beat store site

Static site (HTML/CSS/JS). Free hosting via GitHub Pages.

## What's inside

- `index.html` — the whole page: hero, beat list, licenses, how-it-works, contact
- `styles.css` — gold/black Zapper Boy theme
- `app.js` — **config lives here**: payment links, prices, beat list
- `assets/hero.png` — hero background / default cover art
- `beats/` — put your MP3s here (preview quality is fine; keep files small)

## Before you launch — fill in the ★ blanks in `app.js`

1. `CONFIG.cashApp` — your Cash App link (e.g. `https://cash.app/$cutitupjrn`)
2. `CONFIG.contactEmail` and `CONFIG.instagram`
3. `LICENSES` — change the three prices if you want
4. `TRACKS` — one line per beat:
   ```js
   { title: "my-beat", file: "beats/my-beat.mp3", bpm: "140", tags: "underground" },
   ```

## Put it on GitHub Pages

1. Create a new repo on github.com (name it `cutitupjrn` or anything).
2. Upload everything in this folder to the repo (drag-and-drop on the site works).
3. Repo → **Settings → Pages** → Source: **Deploy from a branch**, Branch: **main**, folder **/ (root)** → Save.
4. Your site is live at `https://<your-username>.github.io/<repo-name>/` in about a minute.

Optional later: point a custom domain (e.g. cutitupjrn.com) at it — free with Pages.

## How sales work

Buyer taps **Buy** → picks a license → pays via Cash App (beat name + email in the payment note) → you send the files within 24 hours. No marketplace cut. (PayPal is optional — set `CONFIG.paypalMe` in `app.js` and its button appears automatically.)

## Limits to know

- GitHub repos cap at ~1GB — use MP3 previews, not WAVs, on the site.
- Delivery is manual for now. If volume grows, we can add auto-delivery later.
