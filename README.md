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

## The next version (2026-12-31)

The owner wants the features of the next version written down before it is out. They stand apart, and each place says that the version is not in the App Store yet: the section `#next` of `index.html` ("Coming in the next version"), and `#next` in `privacy/` and `support/` ("From the next version on"). Nothing about them goes into the rest of the pages, which are about the version in the store.

When that version is out: move what those sections say into the pages, change what is no longer true there (places and Wikipedia are "off at first", "I cannot browse the web", "It cannot use other websites", iOS asks "the first time I need one"), and take the sections away.

## Since noni 2.0 is in the App Store (2026-12-27)

The line under the App Store badge that said the store still had 1.4 is gone. The page shows what is in the store. A feature of a later version stands only in the section for the next version, see above.

Once the owner chose otherwise: on 2026-12-29 the pages were brought up to version 2.2 (pictures, Wikipedia, the 22 GB model, the model button, notifications, what cannot run is not downloaded) on the day 2.2 was uploaded for review, so that the privacy policy already said what the build under review does. Until 2.2 is out, the site is ahead of the store.

If wanted, in the `<head>` of `index.html`: `<meta name="apple-itunes-app" content="app-id=6788587285">`, Safari's own banner on an iPhone.
