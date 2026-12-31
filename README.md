# noni.farm

The website of noni, the AI assistant that runs on an iPhone. Plain HTML, CSS and one script. There is nothing to build.

Look at it on a Mac: `python3 -m http.server 8123` in this folder, then http://127.0.0.1:8123

GitHub Pages serves the `main` branch, so a push to `main` publishes it. `CNAME` holds the domain.

- `index.html`: the first page. It is a conversation: the questions are the app's black bubbles, noni answers on the left. A question that is too long for a narrow phone has its line break written into it (`<br>` in a `.long` or `.longish` bubble), so that the bubble is as wide as its longer line.
- `privacy/`, `support/`: the App Store needs both addresses. They say the same as `docs/appstore/` in the app's repository. Change both together.
- `assets/demo.js`: the example on the first page. Its answers are written there, and the line breaks of its questions too.
- `assets/site.css`: black and white only, in both appearances. What can be pressed is a capsule. Only the phone has a shadow. The widths at which the layout changes are in em, so that larger browser text gets the layout of a narrower screen. What happens under a pointer stands inside `@media (hover: hover)`: an iPhone leaves the last thing that was touched "hovered".
- Corners are iOS's (squircles), not quarters of a circle, wherever the browser can draw them (`corner-shape`: Safari 27.3, Chrome 139; not Firefox yet). Write the corner's radius as the app has it, times `var(--smooth)`, and add the element to the list under "Corners" at the end of `site.css`. Bubbles and rows of one line, buttons and circles stay round, as in the app. Older browsers draw ordinary round corners.
- `assets/app-store-black.svg`, `-white.svg`: Apple's official badge (white on the dark page). Apple's rules: do not change it, one on a page, at least 40 px high, and the credit line at the foot stays. https://developer.apple.com/app-store/marketing/guidelines/
- `favicon.ico`: the n of `assets/icon.svg` on white, 32 and 48 px, for what does not read the SVG.
- `assets/elms-sans.woff2`: Elms Sans (SIL Open Font License), Latin letters only.

Browsers keep files for ten minutes. So that an old `site.css` never meets a new page, its address in every page ends with `?v=` and the first 8 characters of its SHA-256 (`shasum -a 256 assets/site.css`). The same goes for `demo.js`. Change them whenever the file changes.

The site sets no cookies, has no analytics and loads nothing from other hosts. The privacy policy says so, and the Content-Security-Policy in every page holds it to that.

## Which version the pages are about

noni 2.3, since 2026-12-31. The owner asked for it on the day 2.3 (53) went to review, as for 2.2 on 2026-12-29: the privacy policy then says what the build under review does. Until Apple has approved it, the App Store has 2.2 and the site is ahead of it. Two places say so, in words that are also true afterwards: the small line under "How do I start?" and the first paragraph of `support/` ("If the App Store still shows you an earlier version, the new one is on its way"). They can go once 2.3 is out. The sentence "Before version 2.3 …" in `privacy/` stays: the policy is about 2.0 and later.

What to look at when a version changes: the tools ("What can you do?"), what asks first, what goes out and when, the scores of the models, the phone on the first page (its buttons and icons are the app's), and the names of buttons and settings that `support/` quotes (they are in `ios/tools/gen_strings.py` of the app's repository).

If wanted, in the `<head>` of `index.html`: `<meta name="apple-itunes-app" content="app-id=6788587285">`, Safari's own banner on an iPhone.
