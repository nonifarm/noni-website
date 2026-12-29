# noni.farm

The website of noni, the AI assistant that runs on an iPhone. Plain HTML, CSS and one script. There is nothing to build.

Look at it on a Mac: `python3 -m http.server 8123` in this folder, then http://127.0.0.1:8123

GitHub Pages serves the `main` branch, so a push to `main` publishes it. `CNAME` holds the domain.

- `index.html`: the first page. It is a conversation: the questions are the app's black bubbles, noni answers on the left.
- `privacy/`, `support/`: the App Store needs both addresses. They say the same as `docs/appstore/` in the app's repository. Change both together.
- `assets/demo.js`: the example on the first page. Its answers are written there.
- `assets/site.css`: black and white only, in both appearances. What can be pressed is a capsule. Only the phone has a shadow.
- `assets/app-store-black.svg`, `-white.svg`: Apple's official badge (white on the dark page). Apple's rules: do not change it, one on a page, at least 40 px high, and the credit line at the foot stays. https://developer.apple.com/app-store/marketing/guidelines/
- `assets/elms-sans.woff2`: Elms Sans (SIL Open Font License), Latin letters only.

Browsers keep files for ten minutes. So that an old `site.css` never meets a new page, its address in every page ends with `?v=` and the first 8 characters of its SHA-256 (`shasum -a 256 assets/site.css`). The same goes for `demo.js`. Change them whenever the file changes.

The site sets no cookies, has no analytics and loads nothing from other hosts. The privacy policy says so, and the Content-Security-Policy in every page holds it to that.

## Since noni 2.0 is in the App Store (2026-12-27)

The line under the App Store badge that said the store still had 1.4 is gone. The page shows what is in the store: a feature of a later version goes onto it when that version is out, not before.

Once the owner chose otherwise: on 2026-12-29 the pages were brought up to version 2.2 (pictures, Wikipedia, the 22 GB model, the model button, notifications, what cannot run is not downloaded) on the day 2.2 was uploaded for review, so that the privacy policy already said what the build under review does. Until 2.2 is out, the site is ahead of the store.

If wanted, in the `<head>` of `index.html`: `<meta name="apple-itunes-app" content="app-id=6788587285">`, Safari's own banner on an iPhone.
