# Review: roadmap, pixel-art skin, module 00 content, sources

## Verification: copyright year 2027 (2027-01-01)

This is an independent check of branch `chore/copyright-2027`: the uncommitted
changes on top of `bae1b12` (PR #16).

**Ready to merge: yes.** No Blocker, Major or Minor finding is open.

### What changed

- `LICENSE` and `content/LICENSE`: "Copyright (c) 2026-2027 Andres Tangarife".
- The last footer line, in `src/app/app.html`, now reads "© 2027 Andres
  Tangarife" where it had only the year.

### Checks

Layout was tested in Chromium only.

| Check | Result |
|---|---|
| Scope | Three files, one line each. `git diff --check` clean, LF, file modes unchanged. The branch starts from the current `main` on GitHub. |
| `pnpm build` (inside `flock`, private copy) | Pass: 51 prerendered routes. |
| `pnpm test:ci` | **25 files, 455 tests pass.** |
| `pnpm check:contrast` | 28 pairs × 2 themes pass; table current. |
| axe on the private copy | **0 violations**, 51 routes × 4 theme states = 204 pages. |
| Static HTML | All 51 prerendered pages (26 EN with the root page, 25 ES) have the new line with the year 2027. |
| Footer layout | Home, module 01 and lesson 01-05, EN and ES, with and without JavaScript, at 320, 375, 900 and 1280 px: no sideways scroll, no clipped text. The line takes two rows at 375 px, as before, and one from 900 px. In ES at 320 px it takes three rows, before two. |
| Other copyright years | The only first-party notices are the three changed here. README and ARCHITECTURE name the licenses without a year. The years in `content/bibliography.yaml` and `docs/BIBLIOGRAPHY.md` belong to the sources and are unchanged. |

### Findings

| Severity | Area | Location | Recommendation | Status |
|---|---|---|---|---|
| Suggestion | Code | `src/app/app.ts:30` (not changed here) | With JavaScript on, the footer year comes from the reader's clock: a clock set to 2026 or 2028 shows that year, whatever `LICENSE` says. To keep the two the same, set the year at build time. | Open, optional |

### Fixed during verification

Nothing.

**Ready to merge: yes**

## Verification: lesson 01-05 Reading a datasheet and `datasheet-figure` (2026-12-30)

This is an independent check of branch `content/01-05-reading-datasheets`: the
uncommitted changes on top of `4d59b6a` (PR #15).

**Ready to merge: yes.** No Blocker, Major or Minor finding is open. The brief's
decisions D-1 to D-7 are working choices the maintainer has not confirmed.

### What changed

- Lesson 01-05 in EN and ES, its glossary terms, and one wording fix in 01-04.
- `datasheet-figure`, an annotated datasheet of an invented part. Types in
  `FIGURES` are captioned "Figure" / «Figura» and are not counted or listed as
  instruments.
- `mlcc-derating`: its plot's size and axes moved to a shared constant, and its
  second readout keeps room for both notes.
- Left over from PR #15: the router features are in `core/app-router.ts` with a
  spec, §4.9 names its one exception, and the inline script ignores a click on
  something that is not an element.

### Checks

Behaviour was tested in Chromium only.

| Check | Result |
|---|---|
| `pnpm build` (inside `flock`, private copy) | Pass: 51 prerendered routes, `main.js` 352.58 / 97.83 kB. |
| `pnpm test:ci` | **25 files, 455 tests pass**, also in a copy without `content-generated/` and `dist`. |
| `pnpm check:contrast` | 28 pairs × 2 themes pass; table current. |
| axe on the private copy | **0 violations**, 51 routes × 4 theme states. |
| Mutations, in a copy | Without `withEnabledBlockingInitialNavigation` 2 tests fail; without `withNavigationErrorHandler` 1; with the old `closest` line 1; with `FIGURES` empty 2; with another part size in the figure 3. |
| Sources | Opened live: Coilcraft, Yageo, and Fortunato in a browser. Farnell did not answer (60 s timeout), so Samsung and TDK were read in the PDF copies saved on 2026-12-29. Samsung: 39 pages; 25 °C, 1 kHz ±10 %, 1.0 ±0.2 Vrms on p. 2, with no DC voltage named for the capacitance; the DC effect and an X5R, 10 µF, 6.3 V example on p. 16; no DC bias curve for this part. TDK p. 2: the heading's disclaimer, logarithmic axes on several graphs, changes without notice. Coilcraft p. 1: notes 2, 4 and 5 as the lesson gives them, "max" only on DCR; typical curve on p. 2. Yageo p. 7: 1/10 W at 70 °C, 0 % at 155 °C. Fortunato: Table 2, 1.53 µF. |
| Numbers | Recomputed: 4.23 and 5.17 µF; 1.53 µF and 32.6 % at 12 V; 1.38 to 1.40 µF from the low end; 3.43 µF and 73.0 % at 5 V; 5.6 and 8.4 µH; 0.647 and 65 mW. All agree with `mlcc-derating` and 01-03. All three practice answers can be read from the figure. |
| Lesson | Body 1,643 words (EN) and 1,748 (ES) by `countWords`; 255 and 254 before the figure. Same headings, callouts, list items, references and numbers; decimal commas in ES. Marks and labels match the figure. All 32 page links per language resolve. |
| Figure | Accessibility tree: heading, part, table with caption, column heads and row heads with their condition, "not given", notes, graph, key, in that order, EN and ES. No focus stop, no live region. At 320, 375, 900 and 1280 px, 200 % and 400 % zoom, forced colours and both themes: no sideways scroll, no clipped or overlapping text. Screenshots looked at: it reads as a datasheet, and "NOT A REAL PART" / «PIEZA INVENTADA» stands out. No maker's layout, logo or wording. |
| "Interactive" | On the lesson page only in the site's footer line. No instrument label on the module page; 9 min. |
| Against a build of `4d59b6a` | HTML of 48 pages: 40 the same. The other 8 are home, module 01, 01-03 and 01-04 in EN and ES, each with the intended change only. Captions the same. Pixels at 375 and 1280 px: 81 of 96 the same, 12 on those changed pages and 3 on module 00 pages that were the same in three repeats each. `mlcc-derating` in 24 states at 4 widths, EN and ES: same text, colours and curve; ES at 375 px is now 684.1 px high throughout, before 682.1 or 684.1. |
| Failed downloads | Lesson script missing on a first load: page kept, one document load, message. Through a link: one full page load, then the message. Early in-page link with the script missing: one extra load, as §4.9 says. Figure script missing: "This figure failed to load." |
| Code and docs | `tsc` and `git diff --check` clean, LF; line, test, lesson and instrument counts current. Prettier flags only `module-page.html`, as it did before. |

### Findings

| Severity | Area | Location | Recommendation | Status |
|---|---|---|---|---|
| Minor | Technical accuracy | `content/en/01-passives/05-reading-datasheets.md:62`, ES `:64` | The text said that Samsung's page 2 "says nothing there about a DC voltage". That page does name one, for the insulation resistance test. Say it of the capacitance test only. | Fixed during verification |
| Minor | Code | `ARCHITECTURE.md:162` | The count of lesson prose words was not updated for 01-04 or 01-05. | Fixed during verification |
| Suggestion | References | `content/bibliography.yaml:941`, `docs/BIBLIOGRAPHY.md:134` | "Its graphs were not read" no longer fits: the lesson says that several have logarithmic axes. | Fixed during verification |
| Suggestion | Pedagogy | Lesson 01-05, end of the inductor section, EN and ES | Both axes of Coilcraft's inductance graph are logarithmic. Saying so would use the term the lesson has just defined. | Resolved after this check: one sentence added in EN and ES, and all gates run again. The word counts above are from before it. |

### Fixed during verification

- Lesson 01-05, EN and ES: "names no DC voltage for that test" / «no indica
  ninguna tensión continua para esa prueba».
- `ARCHITECTURE.md` §3: about 44,900 words of lesson prose (44,871 by
  `countWords`), not 40,200, a figure from before 01-04.
- `content/bibliography.yaml` and `docs/BIBLIOGRAPHY.md`, TDK entry: "no values
  were read from its graphs".

The build, the unit tests and axe were run again after these fixes.

**Ready to merge: yes**

## Verification: pages survive a failed script download (2026-12-30)

This is an independent check of branch `fix/lesson-survives-failed-script`: the
uncommitted changes on top of `origin/main` (`ed0ac0a`).

**Ready to merge: yes.** The bug is fixed in every case tried, and no loop was
found. There were two rounds: the first ended with two Minor findings, which are
now resolved. The results below are from the second round, on the changed code,
unless they say otherwise. No finding is open.

### What changed

- `core/failed-navigation.ts` handles a failed navigation: the first one of a
  page load keeps the prerendered page, a later one becomes a full page load.
- `core/load-failed.ts` shows a message with a reload button, in EN and ES.
- The first navigation now blocks the start of the app (`app.config.ts`), and
  `RouteState` no longer reads the route when it is created.
- Second round: the inline script in `index.html` is now the whole theme switch,
  CSS picks the button's icon and `core/theme.ts` is gone. New message wording,
  and a layout for low windows.
- ARCHITECTURE §4.6, §4.9 and §5.3, README, ROADMAP A7.

### Checks

Behaviour was tested in Chromium only; Firefox and WebKit are not installed here.

| Check | Result |
|---|---|
| `pnpm build` (inside `flock`, private copy) | Pass: 49 prerendered routes, `main.js` 349.22 / 96.97 kB. |
| `pnpm test:ci` | **23 files, 442 tests pass**, also in a clean copy without `content-generated/` and `dist`. |
| `pnpm check:contrast` | 28 pairs × 2 themes pass; table current. |
| axe on the private copy | **0 violations**, 49 routes × 4 theme states. Also 0 with the message showing, at eight window sizes, light and dark. The tool's four states, set up the same way, do give the theme they name. |
| The bug on `origin/main` | Reproduced in the first round: with the page or lesson chunk answering 404, cut off or truncated, `main` is empty, there is no `h1` and the address becomes `/`. A link whose chunk is gone does nothing. |
| First load, fixed | Page and lesson chunks 404, aborted, truncated and hanging, on home, module, lesson and gate, EN and ES where they differ: `h1`, address, title, language and header link unchanged, one document load. Links, language switch, Back and the reload button work. A failed instrument alone still gives `WidgetHost`'s message. |
| Later navigation | Link, `#path` link, Back, Forward and Ctrl+click after swapping in a build with other hashes, and a language switch whose lesson chunk is missing: the right page each time, one document load per step. With every lazy chunk failing for good: also one per step, none in the 3 s after. |
| Scroll position | The reload button keeps it. Back to a page that has to be loaded again starts at the top; a plain reload does so on `origin/main` too. The browser's back/forward cache was not exercised. |
| Prerendered HTML | 50 files compared with `origin/main`, leaving out hashes, id counters, inline scripts and styles, hydration data and the theme button: the same. |
| Slow 3G (400 ms, 50 kB/s) | First paint 0.6–0.8 s, instrument ready at 4.8–4.9 s and layout shift 0 on both builds, with no console errors from the app. |
| Theme button | Click at 0.8 s, then Enter and Space from 4.5 s, with both OS themes: normal load, instrument late, hanging or 404, page chunk 404, lesson chunk cut off, `main.js` 404 or hanging. In all 16 runs three presses gave three changes, none undone, with the right icon at every step and after a reload. Blocked storage, a change of OS theme and the names in both languages are right; `theme-color` is unchanged. Without JavaScript the button does nothing, as before, but its icon now fits a dark page. Nothing else used the deleted service. |
| Other early clicks | "On this page", sources list, skip link, header links, language switch, breadcrumb and instrument controls, at 0.9 and 4 s with a late instrument, next to `origin/main`: none worse. On both, an early click on "On this page" scrolls back to its target once the page is stable, and an opened sources list closes. A header link or language switch clicked before the app starts is a full page load here. |
| Real errors | A throw in the resolver, the guard and the page's constructor reaches the console once per page load, without a loop. A build with a throw in a resolver or a constructor still fails. |
| Header and `lang` | Static and hydrated values agree on eight pages, EN and ES. |
| nginx | First round (`nginx.conf` is not changed): real `nginx:alpine` with the repo's `nginx.conf`: a missing `.js` gives 404 with `no-cache`, a found one gives `immutable`. |
| `pnpm start` | Works; NG05001 is only a warning. |
| Message | Appears in an existing `role="status"`, takes no focus, is reached with Tab and works with Enter. No sideways scrolling, and the footer is clear of it at the end of the page. |
| Forced colours | axe reports two contrast failures inside the instrument, on `origin/main` as well. A tool artefact: the screenshot shows black text on white. |
| Code and docs | `tsc`, Prettier and `git diff --check` clean; test and line counts current. |

### Findings

| Severity | Area | Location | Recommendation | Status |
|---|---|---|---|---|
| Minor | Code | `src/app/app.config.ts`, ARCHITECTURE §4.9 | With a late instrument an early click on the theme button took effect seconds later and could undo a second click, and the text said otherwise. | Resolved: the button no longer depends on the app, and the text matches what was measured. |
| Minor | Content parity | `src/app/i18n/ui.ts` | The message spoke of instruments on pages that have none. | Resolved: "any instruments on it" / «si tiene instrumentos» is true on every page, also after a fault that is not a download. |
| Suggestion | Code | Cloudflare zone, ARCHITECTURE §5.3 | The live site sends a missing `.js` with `max-age=14400`, so after a rollback a browser can keep the 404 for up to 4 hours, and the reload button does not help. | Resolved in the text. The zone setting is the maintainer's choice. |
| Suggestion | Accessibility | `src/app/core/load-failed.ts` | At 400 % zoom the message left about 60 px for the text. | Resolved: below 300 px of height it scrolls with the page. |
| Suggestion | Accessibility | `src/app/core/load-failed.ts` | The room kept for focus was less than the message's height. | Resolved: 170 px for at most 156 px; no focused control was covered at any size. |
| Suggestion | Accessibility | `src/app/core/failed-navigation.ts` | An unknown address under `/es` kept the English gate with `lang="es"`. | Resolved: `lang` stays `en`. |
| Suggestion | Content parity | `src/app/i18n/ui.ts` (`loadFailed.message`) | "Part of this page did not load. You can read it" / «Una parte de esta página no se cargó. Puedes leerla»: "it" and «la» can be taken for the part that is missing. Say "You can still read the page" / «Puedes leer la página». | Resolved after this check, with that wording; all gates were run again. |

### Fixed during verification

Nothing.

**Ready to merge: yes**

## Verification: lesson 01-04 inductors and `inductor-derating` (2026-12-30)

This is an independent check of branch `content/01-04-inductors`: the
uncommitted changes on top of `origin/main` (`6a9fa22`).

**Ready to merge: yes.** No Blocker, Major or Minor finding is open. The brief's
decisions D-1 to D-7 are still waiting for the maintainer.

### What changed

- Lesson 01-04 in EN and ES, with the `inductor-derating` instrument.
- `limits` on `app-curve` and `noteAlt` on `app-readout`.
- `core/interpolate.ts`, now also used by `mlcc-derating`.
- Bibliography, glossary, ROADMAP, ARCHITECTURE, DESIGN-PIXEL-ART and the brief.

### Checks

| Check | Result |
|---|---|
| `pnpm build` (inside `flock`, copied to `/tmp/iv-dist`) | Pass: 49 prerendered routes. |
| `pnpm test:ci` | **21 files, 433 tests pass**, also in a clean copy without `content-generated/` and `dist`. |
| `pnpm check:contrast` | 28 pairs × 2 themes (+ `prefers-contrast: more`) pass; table current. |
| axe on the private copy | Final run: **0 violations**, 49 routes × 4 theme states = 196 pages. Three full runs: the first, with other browser tests running beside it, reported one missing `h1` on 00-07 (see Findings); the next two, run without them, were clean. |
| Data | Every printed value read again from the three datasheets: part numbers, DCR, Isat, Irms, ±20 %, sizes, 125 °C. All match. |
| Graph points | Read again from the PDFs' vector lines with my own script. Ferrite: 96.9 % at 2 A, 53.0 % at 5 A, line ends at 5.03 A. Composite: 95.1, 87.3, 77.5 and 61.5 % at 2, 4, 6 and 9 A. All within the stated uncertainty. |
| Walkthrough, EN and ES | 46 states typed into the instrument, ES with decimal commas: every value, share, heat and limit matches the lesson. No console errors. |
| Text box | Comma, point, negative, too large, letters, empty and `4500m` all end as a valid formatted value. |
| Arithmetic outside the instrument | Redone: 2.37 and 0.5 µH, 40 %, 832 and 268 mW, about three times the DCR, 6.8 and 5.24 µH, about 90 °C (93 °C by the maker's equation 3). All hold. |
| Worked choice, 6 µH at 4.5 A | Correct: only the composite part stays above 6 µH. The lesson calls the figure a rough low end and says the curves are typical. |
| `mlcc-derating` arithmetic | Same result as `origin/main` at 66,012 inputs, `NaN` and infinities included. |
| Existing instruments | Compared with a build of `origin/main` on the 20 earlier lesson pages at 1280 and 375 px. Panel HTML and input values are the same at load, after typing 7 in every box and after each key. Pixels are the same on 34 of 40 views; the other six differed in some screenshots, matched in repeats, and in the three loaded ten times per build the `origin/main` screenshots vary too. |
| Accessibility | The reserved note is `aria-hidden` and invisible. Both spoken labels are right in all four limit states and for ferrite above 5 A. Reached limits differ by line style, tone glyph and words, also in forced colours. |
| Keyboard only | Core keys, box, slider in that order; arrows, Page Up, Home, End and Enter work; every stop has a visible ring. |
| Layout, 320, 375, 900 and 1280 px, EN and ES | 208 states: no overflow, clipping or overlapping text; targets at least 44 px high; one panel height per width and language. Screenshots looked at, also dark and forced colours. |
| Length (the build's count) | Before the instrument 316 words EN, 340 ES. Body 1,572 EN, 1,725 ES. |
| Parity | Same headings, callouts, list items, widget line, source ids and numbers. |
| Safety policy | One burn callout, before the heating section, in line with 00-06 and in ROADMAP §3.1. No bench step, no mains. |
| Counts in the docs | Tests, routes, lessons, instruments, line counts and `main.js` size are current, ROADMAP A7 included. |
| Code rules and hygiene | CLAUDE.md Angular rules hold; `tsc`, Prettier and `git diff --check` clean; LF only; no stray files. |

### Sources

All were opened on 2026-12-30: the three Coilcraft datasheets, `coilcraft-doc361`,
`ti-ssztav7`, `cenelec-guide-29`, `openstax-fisica-u2-es` §14.1 and §14.2, and
`kuphaldt-liec` vol. I ch. 15 in the ibiblio.org edition. They support what the
lesson takes from them: the meaning of Isat and Irms, hard and soft saturation,
the arbitrary percentage, the lower Isat when hot, the damage from current peaks
and the henry. Figure A.2 of the burn guide (read from a page image made earlier
in this work) shows a threshold of about 65–70 °C for one second on bare metal,
and Table A.1 gives 51 °C for one minute, as in 00-06.

### Findings

| Severity | Area | Location | Recommendation |
|---|---|---|---|
| Suggestion | Code | Lesson route, not part of this change | If one of a lesson page's script files fails to download, the prerendered lesson disappears and the page is left without its `h1`. A build of `origin/main` does the same. This may explain the first axe run: Chromium logged `ERR_NETWORK_CHANGED` in a later test on this machine, but the missing `h1` did not come back in 123 loads. Keep the prerendered page, or show a retry message. |

### Fixed during verification

- `glossary.md`: the ES instrument labels for Isat and Irms now match the screen
  («Isat, límite de saturación», «Irms, límite de calentamiento»).
- `content/bibliography.yaml`: `kuphaldt-liec` and `cenelec-guide-29` now list
  01-04, as `docs/BIBLIOGRAPHY.md` already did.
- Lesson 01-04 EN: "the makers' graphs" is now "the maker's graphs"; both parts
  come from one maker, as the ES text says.

**Ready to merge: yes**

## Verification: lesson 01-03 MLCC DC bias and `mlcc-derating` (2026-12-30)

This is an independent check of branch `content/01-03-mlcc-dc-bias`: the
uncommitted changes on top of `origin/main` (`08a1fdc`).

**Ready to merge: yes.** No Blocker, Major or Minor finding is open. The brief's
decisions D-1 to D-8 are still waiting for the maintainer.

### What changed

- Lesson 01-03 in EN and ES, with the `mlcc-derating` instrument.
- `above` on `app-curve`'s `level`.
- `lessonResolver` waits at most 3 seconds for instruments, with a new spec.
- Bibliography notes, glossary, ROADMAP, ARCHITECTURE, DESIGN-PIXEL-ART and the
  brief updated.

### Checks

| Check | Result |
|---|---|
| `pnpm build` (inside `flock`, copied to `/tmp/dv-dist`) | Pass: 47 prerendered routes. |
| `pnpm test:ci` | **19 files, 408 tests pass.** |
| `pnpm check:contrast` | 28 pairs × 2 themes (+ `prefers-contrast: more`) pass; table current. |
| axe on the private copy | **0 violations**, 47 routes × 4 theme states = 188 pages. |
| Data | `CURVES` equals the brief's §2 table. Figures 1 and 2 read again with my own script: all 0805 points, 1206 at 6 to 16 V and 1210 at 4 to 16 V agree within ±0.03 µF, and so does 1206 at 4 V in Figure 2. My script could not separate 1206 and 1210 from other lines at 2 V. The 1210 line in Figure 2 reads 81 % at 12 V, so it is the X5R part, and no value comes from it. |
| Walkthrough, EN and ES | Start state, five voltages and two sizes read from the Markdown, typed or pressed, and compared with the screen, plus both sizes at 16 V. All match. No console errors. |
| Text box | Comma decimal, negative, too large, letters and empty all end as a valid formatted value. |
| Arithmetic outside the instrument | Redone: 4.7 and 1.53 ms, 2.62 and 3.18 µF, 2.7 times, 67 %, 2.67 and 3.71 µF, 0805 in mm. All hold. |
| Resolver in Chromium | Instrument chunk normal, 1 s late, 5 s late, never answering and failing, each on first load, by a link in the app, and with Back. By link the lesson shows after about 0.3, 1.3, 3.2, 3.2 and 0.3 s. A late instrument is drawn when it comes, and a failed one shows the message. On first load the prerendered instrument stays visible until its code arrives. Back restores the scroll position in every case. |
| Prerendered HTML | All 24 instruments on the 20 lesson pages are in the static files. |
| Existing instruments | Panel HTML, input values and pixels compared with a build of `origin/main` on the 18 earlier lesson pages at 1280 and 375 px, at load, with HTML and values compared again after typing 7 in every box: the same. One page renders in two ways depending on when fonts load; both builds give the same two images. |
| Keyboard only | Size keys, box, slider in that order; arrows, Page Up, Home, End and Enter work; every stop has a visible ring. |
| Layout, 320, 375, 900 and 1280 px, EN and ES | 192 states: no overflow, clipping or overlapping text; targets at least 44 px high; the three sizes stay in one row. Screenshots looked at, also dark and forced colours. |
| Length (the build's count) | Before the instrument 295 words EN, 319 ES. Body 1,561 EN, 1,637 ES. |
| Parity | Same headings, callouts, list items, widget line, source ids and numbers. |
| Terms and links | New terms are defined at first use and are in the glossary. 01-02 and 01-03 link to each other in both languages. |
| Safety policy | No bench step, 16 V at most, no mains. No callout is required; the electrolytic's polarity points to 01-02. |
| References | 7 ids, all resolve. `bibliography.yaml` and `BIBLIOGRAPHY.md` hold the same 103 ids. |
| Code rules and hygiene | CLAUDE.md Angular rules hold; `tsc` and `git diff --check` clean; LF only; no stray files. |

### Sources

- **Opened:** `murata-dc-bias-faq`, `wurth-anp062` (Table 1, Figure 3, pp. 1–2),
  `kemet-c1003-c0g` (pp. 1–3) and `openstax-fisica-u2-es` §8.1. Each supports
  what the lesson takes from it.
- **Read from copies saved on 2026-12-29:** both TDK sheets and Fortunato's two
  figures. Farnell and analog.com timed out for me. The TDK graphs give about
  −35 % and −45 % (0805) and −15 % and −22 % (1206) at 10 and 12.5 V.
- **Not opened: the text of `fortunato-5527`.** A search result for the
  analog.com page repeats Table 2, the remark on voltage ratings, the many
  materials sold as X7R, and the 85 % for 1.0 µF. The story, the compromise on
  materials and the five times larger resistor rest on the 2026-12-30 reading
  recorded in BIBLIOGRAPHY §8.
- The lesson does not give the voltage rating as the reason a part keeps more,
  and uses no X5R data.

### Findings

| # | Severity | Area | Location | Recommendation |
|---|---|---|---|---|
| S-1 | Suggestion | Design | `mlcc-derating.ts`, second readout | From 7.93 to 7.98 V the 0805 reads "50%" with "less than half". Both are true (2.34 µF is 49.8 %), but a reader who types the lesson's 7.93 V may stop at it. Show one decimal between 49.5 and 50 %, or leave it as the brief records it. |
| S-2 | Suggestion | Design | `mlcc-derating.ts`, ES at 375 px | The panel grows 2 px when the note becomes «menos de la mitad» and wraps. It does not happen in EN or at the other widths. Hard to notice; reserve two lines for the note if it is ever touched. |
| S-3 | Suggestion | Technical accuracy | "How to choose the part", step 4, EN and ES | 3.18 µF is only 6 % above the 3 µF needed, and it starts from a typical figure. "Rough low end" is honest, and the warning before it explains typical curves. One more sentence here would tie them together: the curve is typical, so a real part can be lower still. **Applied 2026-12-30.** |

The two CSS lines over 100 characters in `control.ts` (144 and 153) are the same
on `main`, so they are outside this change.

### Fixed during verification

- `ARCHITECTURE.md` §3: about 40,200 words of lesson prose, not 36,900, which
  was the count before this lesson.

**Ready to merge: yes**

## Verification: lesson 01-02 Capacitors and `cap-holdup` (2026-12-29)

This is an independent check of branch `content/01-02-capacitors` at `e2085c9`
against `improve/clarity-pass` (PR #11, verified below). The trivial fixes
listed at the end are left uncommitted.

**Ready to merge: yes** (re-verified 2026-12-30, next section). The first pass on
2026-12-29 said no, with two Minor findings open; both are now fixed.

### Re-verification (2026-12-30)

Head `b62537d`: the fixes for the findings below, and the merge of PR #11's
review fixes.

- **Findings.** m-1, m-2 and S-1 to S-4 are resolved. The lesson fixes were read
  on the built pages in EN and ES; `byte` is in the glossary with the same
  definition, and ROADMAP's 01-03 row is corrected.
- **Changed text.** Accurate, terms defined, EN and ES say the same. By the
  build's count, 425 words (EN) and 448 (ES) before the instrument, and 2,004 and
  2,189 in the body. ES has almost no room left under either limit.
- **With the merged code**, EN and ES at 1280 and 375 px: `cap-holdup` is on the
  page at first load. 01-01 → 01-02, Back (same scroll position), Forward and
  prose links work without a reload. Typed values survive following the sources
  link and Back within the page. The sources list opens from its link or a deep
  link and is closed on the next lesson. No console errors. The instrument's
  chunk is requested on the 01-02 page and on no other EN page.
- **Walkthrough** repeated in both languages: all values match.
- **Gates.** Build: 45 routes. Tests: 17 files, 384 pass. Contrast passes. axe:
  0 violations, 45 routes × 4 theme states = 180 pages.
- **Suggestion, outside this change.** On first load, the lesson header
  rewraps about 0.3 s in on all five lesson pages I measured, probably when the
  web fonts swap in (layout shift 0.04 to 0.29). The instruments do not move it.
- **Fixed here.** `ARCHITECTURE.md`: `lesson/` is 728 lines, not 727.

### What changed

- Lesson 01-02 in EN and ES, with the `cap-holdup` instrument.
- Optional `level` on `app-curve`, optional `plus` on `schCapacitor`.
- `app-control` always shows the formatted value after a commit or blur.
- Sources and briefs for 01-02 to 01-05; glossary, ROADMAP, ARCHITECTURE and
  DESIGN-PIXEL-ART updated.

### Checks

| Check | Result |
|---|---|
| `pnpm build` (inside `flock`, copied to `/tmp/v2-dist`) | Pass: 45 prerendered routes. Passes again after the fixes below. |
| `pnpm test:ci` | **15 files, 359 tests pass.** |
| `pnpm check:contrast` | 28 pairs × 2 themes (+ `prefers-contrast: more`) pass; table current. |
| axe on the private copy | **0 violations**, 45 routes × 4 theme states = 180 pages. Run before the two ES wording fixes, which change text only. |
| Walkthrough, EN and ES | Start state and all seven steps typed or pressed. Every value, note and percentage in the prose matches the display. No console errors. |
| Arithmetic outside the instrument | Redone: 2.35 mC, 87.7 ms, 226 µF, 283 µF, 6.36 mA, 8.36 V, 13.5 V/s, 90 mA, ESR 0.45 Ω and 2 mV, leakage 0.35 mA, volume ratio 1.45. All hold. |
| Text box | `5.2m` twice, letters, empty, 0, negative, out of range, `330 µF` and a comma decimal all end as the formatted value. |
| Existing instruments | Panel HTML and box values are identical to a build of `improve/clarity-pass` on all 16 earlier lesson pages, at load and after typing 7 in every box. |
| Keyboard and focus, 375 and 1280 px | Tab order is box, slider, box, slider, threshold. Every stop has a visible ring. Arrows move the threshold and the sliders; Home, End and Page keys work. |
| Layout, 320, 375, 900 and 1280 px, EN and ES | No horizontal overflow, no clipped drawing text. |
| Bench step | 9 V, at most 90 mA, inside §3.1. Ten seconds through 1 kΩ is about 21 time constants. Steady heat is 4 mW in the 100 Ω and 40 mW in the 1 kΩ. |
| Safety policy | Both §3.1 callouts for 01-02 are present in EN and ES, before the bench step. |
| Length (the build's count) | Before the instrument 396 words EN, 421 ES. Body 1,981 EN, 2,163 ES. |
| References | The same 10 ids in EN and ES, all resolve. `bibliography.yaml` and `BIBLIOGRAPHY.md` hold the same 103 ids. |
| Briefs 01-03 to 01-05 | Every source id resolves, and the worked examples I recomputed agree with the briefs' own tables. Their sources were not opened. |
| Code rules and hygiene | CLAUDE.md Angular rules hold; `git diff --check` clean; LF only; no stray files. |

### Sources opened

All ten sources of 01-02 were opened. The figures quoted from these were found
in them:

- `microchip-atmega328p`: Tables 8-2, 29-8 and 29-12, Figs. 29-1 and 35-5,
  §11.5 (DS40002061B; the brown-out and current tables are cited from
  revision A).
- `chemicon-kmq`: ranges, ±20 %, tan δ, leakage, the four 10 × 12.5 mm parts,
  and the longer + lead in the drawing.
- `chemicon-al-precautions`: reverse voltage p. 1, about 1 kΩ p. 2, gas over
  100 °C, eyes and skin p. 4. "Get medical help" is the lesson's own addition,
  on the safe side.
- `chemicon-al-technote` §5-6 and Fig. 15, `tdk-al-general` §3.1.6 and the ESR
  formula, `kemet-goldmax-x7r` pp. 1–2, `wima-mks2`, `kingbright-wp7113id`,
  `kuphaldt-liec` ch. 13.
- `openstax-fisica-u2-es` §8.1: «un faradio es un culombio por un voltio».

### Findings

| # | Severity | Area | Location | Recommendation |
|---|---|---|---|---|
| m-1 | Minor | Technical accuracy | `content/en/01-passives/02-capacitors.md:33` and `:72`, and the ES counterparts | The lesson names the Arduino Uno, then uses 5.2 mA at 8 MHz and a 2.7 V threshold. An Uno runs the chip at 16 MHz. There it draws more, and Fig. 29-1 allows only 10 MHz at 2.7 V. A reader who tries this on an Uno will not get 208 ms. The brief knows this (§5); the lesson does not say it. Add one sentence that the figures are for the chip alone at 8 MHz, not for an Uno board. |
| m-2 | Minor | Pedagogy | Same files, first paragraph; `glossary.md` | "Byte" is used from the second sentence on, but no lesson defines it and the glossary has no row (SKILL.md §3). Define it in a few words and add the row. |
| S-1 | Suggestion | Technical accuracy | "Choosing the part for the logger" | "Everything at its bad end" leaves the supply at 5 V. At 4.75 V the time is still 77 ms, so the choice holds; say that the supply is taken as 5 V. |
| S-2 | Suggestion | Technical accuracy | Second safety callout | Say to disconnect the supply first, then discharge. With the battery still clipped on, the 1 kΩ does not empty the capacitor. |
| S-3 | Suggestion | Content parity | ES lesson, "un 20 % abajo" | «un 20 % por debajo» is more neutral and is what the instrument's spoken text uses. |
| S-4 | Suggestion | Plan | `docs/ROADMAP.md` §4, row 01-03 | It still says "by package and dielectric"; the brief dropped the dielectric control (D-2, D-8). |

### Fixed during verification

- ES lesson, safety callout: «fuentes conectadas a la red eléctrica» could be
  read as only those plugged in. Now «fuentes que se enchufan a la red
  eléctrica», matching EN "mains power supplies".
- ES lesson: «una cosa por vez» is now «una cosa a la vez», as in 01-01.
- `docs/ROADMAP.md`: the total said 8 lessons and 8 instruments done; it is 9
  and 9 (60 and 57 to go). A7's list of specs now names `cap-holdup`,
  `schCapacitor` and the `app-control` text box.
- `ARCHITECTURE.md`: 45 prerendered routes, not 43; about 10,900 source lines
  and 36,900 words of prose, not 10,300 and 32,500.

## Verification: clarity pass (2026-12-29)

This is an independent check of branch `improve/clarity-pass` at `f14a780`
(two commits on `main`), plus the trivial fixes listed below, which are left
uncommitted. I re-ran every gate and tested each claim on a private copy of
the built site with my own Playwright scripts, kept outside the repo.

**Ready to merge: yes.** No Blocker, Major or Minor finding is open.

### What changed

- Only a paragraph that is one code span is a display formula.
- Lesson numbers in the prose link to published lessons. Reading time is
  computed. Short lesson references and `minutes:` fail the build.
- "On this page", heading anchors, and sources in a closed `<details>`.
- Home page with a working instrument and new copy; reader-facing instrument
  names; `00-03` numbering everywhere.
- Phones: readouts straight after the drawing; a masthead that fits.
- Lesson 01-01 reordered and cut; length rules in SKILL.md and ROADMAP §3.

### Checks

| Check | Result |
|---|---|
| `pnpm build` (inside `flock`, copied to `/tmp/ver-dist`) | Pass: 43 prerendered routes. |
| `pnpm test:ci` | **13 files, 335 tests pass.** |
| `pnpm check:contrast` | 28 pairs × 2 themes (+ `prefers-contrast: more`) pass; table current. |
| axe on the private copy | **0 violations**, 43 routes × 4 theme states = 172 pages. |
| Static HTML, JavaScript off, all 16 lesson pages | No code span is a block outside `p.formula`, and no one-code paragraph is unmarked. Lesson links equal the set I derived from the text: published, first mention per `##` section, right title and language, none to the page itself. No duplicate ids, no bare `#` links. Both contents lists match the headings. Sources are closed and the count is right. EN and ES have the same number of headings, links and formulas and the same minutes. |
| No JavaScript, clicks | Contents links reach their heading, the sources open by click (following their anchor alone does not open them), and a lesson link loads the lesson. |
| Build failures (in a `git archive` copy) | "lesson 03", "lecciones 00-01 y 02" and `minutes:` each exit 1. "lesson 05-01" (unpublished) builds as plain text. |
| Anchors and keyboard, 1280, 1100, 900, 375 and 320 px, EN and ES | Every contents link followed with Enter lands clear of the masthead, focuses its heading, and marks it in the rail. Tab then continues after the heading. The rail shows from 1100 px and stays at 84 px. Sources open from the list, from a deep link, and again after being closed; they are closed on the next lesson. The skip link focuses `<main>`. |
| Links in prose and callouts | Followed without a page reload; Ctrl+click opens a tab. No console errors. |
| Layout, 13 widths from 320 to 1280 px, 10 pages | No horizontal overflow, no masthead overlap (also with a wide fallback font up to 561 px), and the order is drawing, readouts, controls whenever the panel stacks. |
| 01-01 numbers | Every setting in the prose typed or pressed in both languages: 11 states each, batches 1 to 5 included. All values match to the displayed precision. The arithmetic outside the instrument was redone by hand and holds. |
| 01-01 length | First instrument after 317 words (EN) and 326 (ES). Body 1,955 words EN and 2,152 ES as the build counts them (2,067 and 2,275 by a plain count). |
| 01-01 terms, claims and references | Each term is defined at or before first use in the new order, or in an earlier lesson. No claim is stronger than its note. The 16 ids resolve and are the same in EN and ES; no source was added. I checked claims against the notes, not against the source documents again. |
| Code rules and hygiene | CLAUDE.md Angular rules hold. `git diff --check` clean, LF only, no stray files. |

### Findings

| # | Severity | Area | Location | Recommendation |
|---|---|---|---|---|
| S-1 | Suggestion | Plan | `docs/ROADMAP.md` "Open follow-up (2026-12-29)" | It lists the two lessons over the length limit, but not the four whose first instrument comes after 450 words (EN, plain count): 00-01 (479), 00-02 (548), 00-05 (621), 00-06 (760). Add them. |
| S-2 | Suggestion | Plan | `SKILL.md` §5, `docs/ROADMAP.md` §3 step 5 | Say which language and which count the 2,200 limit uses. ES 01-01 is 2,152 or 2,275 depending on the method. |
| S-3 | Suggestion | Content parity | `src/app/i18n/ui.ts`, ES `home.status` | "Las demás se están escribiendo" says all the rest are being written; EN says "More are being written". Use "Se están escribiendo más". |
| S-4 | Suggestion | Content parity | `src/app/i18n/ui.ts`, `home.principles[1]` | The Tolerance spread instrument has no moving dashes. "In most of them, moving dashes show…" would be exact, in both languages. |
| S-5 | Suggestion | Content parity | `content/es/01-passives/01-real-resistors.md:136` | "una cosa por vez" is regional; "una cosa a la vez" is neutral. |

### Fixed during verification

- `ARCHITECTURE.md` §4.8 table: per-lesson chunks are 8.6–35.0 kB and
  2.8–10.4 kB (it said 34.1 and 10.3).
- `ARCHITECTURE.md` §3: about 32,500 words of lesson prose, not 34,000, now
  that 01-01 is shorter.
- `docs/ROADMAP.md` A7: 335 specs, not 294, with the compiler's text steps named.
- `tolerance-spread.ts`: a style comment said the readouts drop to one column
  below 375 px. They keep two columns at 360 and 340 px and drop at 320 px.

**Ready to merge: yes**

**After verification:** suggestions S-1 to S-5 were applied by the orchestrator
in the same commit as this section. Build, 335 tests, contrast and axe
(0 violations) passed again afterwards.

## Verification: schBattery dim seam (2026-11-05)

This is an independent check of branch `fix/schbattery-dim-seam` at
`aacf314` (one commit on `main`), plus the trivial fixes listed below,
which are left uncommitted. I re-ran every gate, built `main` separately
(a `git archive` copy in `/tmp`) and compared real renders of both builds
pixel by pixel, and mutation-tested the new spec cases.

**Ready to merge: yes.** No Blocker, Major or Minor finding is open. All
gates pass, the seam is gone in every state that showed it, and nothing
else on screen changed.

### What changed

- `src/app/schematic/schematic.ts` `SchBattery`: the plates, leads and dots
  are wrapped in `<svg:g class="art">` and the component adds `ART_STYLES`,
  as `schInductor` and `schPot` do. The `+`, name and value text stay outside
  the layer. A doc comment explains why.
- `src/app/schematic/schematic.spec.ts`: four cases (two per kind). The
  drawing sits inside one `g.art` with the text outside it, and under `dim`
  the computed opacity is 0.55 on `g.art`, 1 on its parts, and unset or 1 on
  the text.
- `ARCHITECTURE.md` §4.5 and `docs/DESIGN-PIXEL-ART.md` (file table and the
  "Schematic dim" cue) list `schBattery` with the other `g.art` symbols.

### Checks

| Check | Result |
|---|---|
| `pnpm build` (inside `flock`, copied to `/tmp/vbatt-dist`) | Pass: 43 prerendered routes; glyph check passes; `thevenin` 22.82 / 6.70 kB. |
| `pnpm test:ci` | **12 files, 294 tests pass** (schematic 77, up from 73). |
| `pnpm check:contrast` | 28 pairs × 2 themes (+ `prefers-contrast: more`) pass; table current. |
| axe on the private copy | **0 violations**, 43 routes × 4 theme states = **172 pages** (light 0, system-dark 0, dark 0, light-forced 0). |
| Diff review | `git diff -w` on `schematic.ts` shows only the new `<svg:g class="art">` wrapper, the comment and the `styles` change. Paths, rects, pins, text positions and classes are byte-identical to `main`. Labels are outside `g.art`, so they keep the muted-ink dim rule and never go transparent. `.sch--dim .art .stroke/.fill` (three classes) beats `SYMBOL_STYLES`' `.sch--dim .stroke/.fill` (two), so the parts reset to 1. CLAUDE.md Angular rules: nothing new (native `@if`, attribute bindings, no `standalone`, no `OnPush`). |
| Spec cases are meaningful (mutation test, under `flock`, file restored with `git checkout` afterwards) | With `main`'s `schematic.ts` and the branch spec, all 4 new cases fail. With the branch template but `${ART_STYLES}` removed from `SchBattery`, the 2 "dims the layer to 0.55" cases fail (75 / 77 pass). So the cases check both the structure and its effect. |
| Visual check (throwaway Playwright from `AXE_TOOLS_DIR`, outside the repo; `main` and branch builds served side by side; EN 00-07 page, AA → `cell`, 9 V → `battery`; the battery's `g.sch` class set to plain, `sch--dim`, `sch--hot` and both; light and dark; device scale 4, reduced motion) | **Plain and highlight:** pixel-identical to `main` for both kinds in both themes (0 differing pixels). **Dim:** on `main` a 50-pixel block (2 × 1 units at 5.12 px/unit) at the bottom lead / last plate is darker (light `62,74,59` against the dimmed ink `109,120,101`; dark `113,199,135` against `80,142,96`). On the branch it has the uniform dimmed ink. **Dim + highlight:** on `main` 200–220 seam pixels (the 2-unit cap of the 4-wide lead) at `153,96,53` (light) / `204,144,75` (dark). On the branch they are uniform. The rest of the dimmed drawing differs from `main` by at most 1 in one channel (group versus per-element opacity rounding), which is invisible. Crops checked by eye: the dark band under the plate on `main` is gone on the branch. No console or page errors. |
| 00-07 page unchanged | Full-page screenshots at 1280 px of `/en/fundamentals/real-sources/` and `/es/fundamentos/fuentes-reales/`, light and dark, are **byte-identical** between `main` and the branch. The widget's SVG for AA and 9 V is identical at device scale 4. The battery is never dimmed or highlighted there, as expected. The light page height alternates between two values on repeated loads of either build (see S-1), so the comparison was retried until both builds settled on the same height. |
| Overlap audit (the implementer's claim) | Every other symbol has at most one dimmable element: `schResistor`, `schCapacitor`, `schSource`, `schMeter`, `schGround` and `schBox` are one `path.stroke` each; `schTerminal` and `schJunction` are one rect; `schCurrent` is one `path.fill` (several subpaths in one element composite once). `schWire`'s `.flow` overlay has no opacity rule, so only the wire under it dims, and no seam forms. `schLabel` is text only. The claim holds. Overlaps between separate symbols (a battery lead over a wire's end) are the same on `main` and the branch, and are outside this change. |
| Docs | ARCHITECTURE §4.5 and DESIGN-PIXEL-ART (file table and "Schematic dim" row) match the code: three `g.art` symbols, 0.55, labels outside. The `SchBattery` doc comment is right: the cap reaches 1 unit into the plate, and 2 when highlighted. The line counts and test counts elsewhere were stale (fixed below). |
| Hygiene | `git diff --check main...HEAD` clean. The four changed files have no CR and end in a newline. `git status` was clean before my edits, with no untracked files. All harness files, builds and screenshots are in the session scratchpad and `/tmp` (`vbatt-*`). |

### Findings

| # | Severity | Area | Location | Recommendation |
|---|---|---|---|---|
| S-1 | Suggestion | Design | 00-07 page in the light theme (pre-existing, both builds; out of scope) | Four loads of the same build give a document height of 16797 px on three and 17155 px on one (1280 px wide, EN). The same happens on `main`, with the same fonts loaded each time. This change does not cause it. Find which block's height changes (likely something that lays out before a late resource arrives) in a separate pass. |

01-01 findings touched by this change:

| # | Status | Evidence |
|---|---|---|
| 01-01 S-1 (`schBattery` dim seam) | **Resolved** | The drawing dims as one `g.art` layer. Under `dim` and `dim + highlight` the lead/plate overlap now renders in the uniform dimmed ink in both themes and both kinds (pixel evidence above). The spec cases guard both the structure and the effect. |
| 01-01 S-2 (spec asserts the `g.art` effect) | Open, Suggestion (narrowed) | `schBattery`'s cases now assert the computed opacities. `schInductor` and `schPot` still assert the structure only. |

### Fixed during verification

- `ARCHITECTURE.md` §3 tree: `schematic/` "706 lines, plus an 855-line
  spec" → "715 lines, plus an 883-line spec" (`wc -l`).
- `ARCHITECTURE.md` §5.5: 290 → 294 tests.
- `docs/ROADMAP.md` A7: `pnpm test:ci` runs 290 → 294 specs.

**Ready to merge: yes.** No Blocker, Major or Minor finding is open. One
out-of-scope Suggestion is recorded.

## Verification: 01-01 Real resistors: tolerance, standard values and temperature (2026-11-04)

This is an independent check of branch `content/01-01-real-resistors` at
`083067a` (seven commits on `main`), plus the trivial fixes listed below,
which are left uncommitted. I re-ran every gate, drove the instrument by
keyboard in both languages, re-implemented the brief's random model from
§5 without importing repo code, and re-read five of the new sources from
their published URLs instead of relying on the implementers' reports.

**Ready to merge: no.** Three Minor findings are open (m-1 to m-3). All
gates pass, the instrument reproduces the brief's worked examples exactly,
and EN/ES parity holds; the open items are one technical claim in both
lessons and the brief, one source qualifier, and unrecorded instrument
deviations in the brief.

### What changed

- New lesson `01-passives/01-real-resistors` (EN `real-resistors`, ES
  `resistores-reales`, 14 minutes): opening, five sections, one
  `tolerance-spread` instance with default props, one `:::safety`
  ("Measuring resistors safely" / «Medir resistores con seguridad») before
  the bench step, one `:::key`, a closing `:::note`; 16 reference ids, the
  same in EN and ES. Glossary 01-01 section (18 rows) and the E12 row updated.
- New instrument `src/app/widgets/tolerance-spread/` (component, pure maths,
  41-test spec), registered in `widget-registry.ts`; new `ui.ts` keys in EN
  and ES.
- Step 3 shared code: `app-histogram` (`ui/histogram.ts`, 8-test spec, entry
  in `SPOKEN_INPUTS` of `tools/check-glyphs.mjs`); `schInductor` and `schPot`
  in `schematic/schematic.ts` (spec 30 → 73 tests), with the `g.art` dim
  layer (`ART_STYLES`) and a shared `RESISTOR_V` path.
- 8 new sources (`tt-tn004`, `ti-snva112`, `knudtsen-2022`, `johnson-2010`,
  `vishay-std-ohmic-values`, `vishay-decade-table`, `yageo-mfr`,
  `vishay-tnpw-e3`), 01-01 notes on six existing ones, nine new BIBLIOGRAPHY
  §8 rows.
- `docs/briefs/tolerance-spread.md` (D-1 to D-23); ROADMAP, ARCHITECTURE,
  DESIGN-PIXEL-ART, README.

### Checks

| Check | Result |
|---|---|
| `pnpm build` (inside `flock`, copied to `/tmp/ver0101-dist`), then `ng build --verbose` | Pass: content 12 modules, 8 lessons × 2; glyphs **1537** instrument strings all covered; **43 prerendered routes** (41 + the two 01-01 pages). `main` 328.38 / 91.78 kB; `tolerance-spread` 15.47 / 5.27 kB (bundles `app-histogram`); 01-01 lesson chunks 23.90 / 7.81 kB (EN) and 27.39 / 8.92 kB (ES). Per-lesson range still 7.8–33.4 kB, per-instrument still 5.6–22.8 kB. |
| `pnpm test:ci` | **12 files, 290 tests pass** (format 33, ohm-law 12, resistor-network 14, divider 16, kirchhoff 14, meter-loading 23, power-dissipation 19, thevenin 27, tolerance-spread 41, curve 10, histogram 8, schematic 73). |
| `pnpm check:contrast` | 28 pairs × 2 themes (+ `prefers-contrast: more`) pass; table current (no new colour). |
| axe on the private copy | **0 violations**, 43 routes × 4 theme states = **172 pages** (light 0, system-dark 0, dark 0, light-forced 0). |
| Behaviour test (Playwright from `AXE_TOOLS_DIR`, outside the repo), keyboard only, EN and ES | All functional checks pass, no console or page errors. Tab order inside the widget: Tolerance radio → Assumed shape radio → New batch → Vin box → slider → R1 box → slider → R2 box → slider. ArrowRight on Tolerance gives W-2 exactly (±1%, 4.455 V to 4.545 V; ±0.5%, 4.477 V to 4.521 V; +0.7%, 4.534 V); ArrowRight on shape gives W-3 (±3.9%, 4.327 V to 4.671 V; +4.9%, 4.719 V); Enter and Space on New batch step batches 2–5 with the brief's figures (batch 2 ±2.4%, +4.2%, 4.688 V; batch 3 −3.9%, 4.325 V; batch 5 ±2.4%, −4.3%, 4.305 V); the live region is empty until New batch, then reads "Batch 2: 95% of builds within ±2.4%, furthest +4.2% off." (ES «Lote 2: …»); keys and sliders never write to it. Typed values: 10k / 1k 818.2 mV, ±9.5% (746.7 mV to 895.7 mV), batch 1 ±4.4% (782 mV to 853.4 mV), +7% 875.5 mV; 1k / 10k 8.182 V, ±0.9% (8.104 V to 8.253 V), ±0.5%, −0.7%; 12 V, 10k, 2.7k: 2.551 V, ±8.1% (2.356 V to 2.758 V), and ±1.6% at 1% (the prose's figure). ES: default «4,5 V», «±5 %», «de 4,275 V a 4,725 V», «+3,7 %», «4,668 V, lote 1»; the prose's `2,7k` (decimal comma) and `2.7k` both parse, ±8,1 % then ±1,6 %. Histogram: `role="img"`, spoken label updates with the numbers; two `4 4` dashed band rules; tick labels 4.275 V, 4.5 V, 4.725 V, title Vout, minor ticks at ±1 %. Focus ring visible on every control. |
| Layout, 375 / 900 / 1280 px, light and dark, EN and ES, for 10k/10k, 100k/100k, 1M/1M, 10k/1k, 100/1M | No horizontal page or widget overflow anywhere; both segments stay on one row at every width (key tops differ by the pressed key's 2–3 px offset only); readout grid is 1 column at 375 px, 2 at 900 and 1280. No collision between the right-aligned accent nominal at (30, 5.6) and the `±5 %` resistor values, including `100 kΩ ±5 %` and `1 MΩ ±5 %` at 375 px, which confirms the reason for moving it; no histogram text collisions. The only bounding-box contacts are the stacked name/value lines of each resistor (about 3 px of line box), the same as every schematic. Screenshots at 375 and 1280 px, both themes, checked by eye. |
| Maths (independent re-implementation of brief §5 in a throwaway script) | mulberry32(1) and the first four bell and flat deviates match brief §5 spec cases 1–2 to the last digit. W-1: 4.5 V; 4.275 / 4.725 V; lo95 4.388, hi95 4.605 (±2.48 %); furthest 4.668 V (+3.74 %); first three 4.368, 4.388, 4.451 V; sd 54.128 mV (1.203 %, first-order 1.1785 %); the 66-bin array equals the brief's exactly, max 64. W-2: 4.477 / 4.521 V, +0.75 %, max bin 271, same bins. W-3: 4.327 / 4.671 V (±3.85 %), furthest 4.719 V (+4.88 %), 38 builds beyond ±4 % ("a few dozen"), max bin 38; flat 1 % 4.466 / 4.534 V, +0.98 %, max 158; flat sd/nominal 2.048 % against 2.041 %. Batches 2–5: ±2.36, 2.32, 2.38, 2.39 %; furthest +4.19, −3.88, −3.43, −4.33 %. W-4: −8.734 / +9.479 %; 1k/10k −0.948 / +0.873 %; 12 V 2.551 V, −7.654 / +8.107 %, at 1 % ±1.584 % (→ ±1.6 %). W-5: 2.520 % and 8.921 % (TI 2.54, 9.02), 15 V 2.867 % and 10.728 % (TI 2.87, 10.76), six-sigma RSS 1.453 % and 5.362 % (Table 4 1.45, 5.36). W-6: 9·9.75/19.75 = 4.443 V (−1.27 %), 4.557 V, metal film 4.511 V, 10.3 kΩ. W-7: ratios 10.07 %, 21.15 %, 2.43 %; see m-1 for the band gaps. Truncated bell: 67.9 % of parts within t/3 ("about two in three"). Bench divider 450 µA, 2.03 mW per resistor. |
| Sources (fetched 2026-11-04; PDF text extracted with pypdf outside the repo) | `ti-snva112`: Table 1 at 5.0 V, ΔVref ±1.0: 2.54 % (1 %) and 9.02 % (5 %), 15 V 2.87 / 10.76; Table 4 1.45 / 5.36; "excessively conservative tolerance limits" (§3 p. 2); "the vendor may be reluctant to release this data" (§6 p. 4); Fig. 6 "Typical Resistor Variation: 1% General Purpose 0805 SMD", axis 130–136 Ω; Table 1's 2.64 % misprint at 3.3 V confirmed. `johnson-2010` (sigcon.com): 1983, 300 resistors, 10 % carbon composition, "none-absolutely none" within the 1 % window, the mentor's napkin explanation, no measured values. `vishay-tnpw-e3` (rev. 10-Apr-2026): TCR ±50/±25/±15/±10 ppm/K (p. 1), ≤ 0.05 % after 1000 h in general mode (p. 2); the same document's p. 3 table also lists TNPU e3 at ±5 and ±2 ppm/K (m-2). `yageo-cfr`: tolerance codes G ±2 % and J ±5 % only; Table 2 CFR-25 "-500 ~ +350" ppm/°C under 100 kΩ; endurance at 70 °C 1,000 h ±3.0 % + 0.05 Ω. `knudtsen-2022` (Electronic Design, Steve Knudtsen, ADI, 1 Feb. 2022): "worst-case limits are statistically improbable"; "both worst-case and statistical analysis provide valuable insights". `stackpole-cf` returned 403 to scripted requests and was not re-checked. Nothing from BIBLIOGRAPHY §8 supports a figure: IEC 60063 is cited for its existence only, the pairing is presented as a convention, `hyperphysics-es` only for four-band colours and letters, `johnson-2010` only as an anecdote, no hobbyist measurement is used. |
| Safety (brief §8, ROADMAP §3.1) | One `:::safety` callout in the same place and with the same claims in EN and ES, directly before the bench step; bench is a 9 V battery and 10 kΩ parts, power off, one end lifted, leads in COM and V/Ω. No suggestion to heat a resistor (the 50 K case is a datasheet calculation), no bench build of an instrument extreme, no in-circuit powered measurement. Instrument clamps Vin 1–24 V, R 100 Ω–1 MΩ, shows no power or temperature and has no warn/danger tone. ROADMAP §3.1 table has the 01-01 row (D-18). |
| EN/ES parity, SKILL.md, glossary | Same sections, widget line, callouts, 16 references and numbers; ES decimal commas, «…», tú, LatAm wording («computadora», «agregar»). Control labels in the prose match `ui.ts` (Worst case / «Peor caso», 95% of builds / «95 % de los montajes», Furthest of 1000 / «El más alejado de 1000», Bell / «Campana», Flat / «Plana», New batch / «Otro lote», Assumed shape / «Forma supuesta»). No em dashes; average sentence 17.1 words (EN) and 19.4 (ES). Every new term defined at first use and in the glossary. The 01-01 title matches ROADMAP §4 and the glossary heading. |
| Code (CLAUDE.md Angular rules) | Standalone by default, no `standalone: true`, no explicit `OnPush`, `input()`, signals, `linkedSignal` seeded through `parseValue` and clamped, `computed()` for all derived state, native `@for`, `[class.x]` bindings, no `ngClass`/`ngStyle`, module-counter radio names, live region written only by New batch. `app-histogram` is generic, `role="img"` or `aria-hidden` when unlabelled, nothing focusable. Spec coverage of the symbol deviations: leads-only highlight (stroke-width 4 on `path.lead`, 2 on coil and core, butt caps) and the `g.art` structure are asserted. |
| Docs | ROADMAP status, module 01 (1 of 5), totals (69 / 61, 66 / 58), A1 row, A2 note, §3.1 row; ARCHITECTURE tree, §4.4, §4.5, §5.5; DESIGN-PIXEL-ART file table and non-colour cues (including the 1-unit minimum bar, which the code enforces); README. Every "TBD-by-verification" marker filled below. |
| Hygiene | `git diff --check main...HEAD` clean; no CR in any changed file, all end in a newline; `git status` before my edits clean; no untracked file; no harness, screenshot or scratch file in the repo (all in the session scratchpad and `/tmp`). |

### Findings

| # | Severity | Area | Location | Recommendation |
|---|---|---|---|---|
| m-1 | Minor | Technical accuracy | `content/en/01-passives/01-real-resistors.md` "Standard values" ¶2 ("Neighbouring bands meet or nearly meet, so whatever value you work out, a listed value lies within about its tolerance") and ES ¶2 («Las bandas vecinas se tocan o casi se tocan…»); `docs/briefs/tolerance-spread.md` §6 W-7 bullet 2 ("touch or just overlap … within tolerance") | At ±5 % the E24 bands leave gaps at seven of 24 steps, not only 27→30 and 82→91: 13→15 (13.65 to 14.25 kΩ, a 4.4 % gap), 16→18 and 24→27 (1.8 %), 18→20 and 27→30 (0.5 %), 82→91 (0.4 %), 56→62 (0.2 %); at ±10 % E12 has 12→15 (2.3 %) and 22→27 (0.4 %). A value midway between 13 and 15 is 7.4 % from the nearest E24 value (11.8 % for E12). Content agent: say the neighbours' bands come close and sometimes leave a small gap (13 and 15 kΩ at 5 % leave about 4 %), and that any value is within about 7 % of an E24 value, or drop the "within its tolerance" clause; same change in EN and ES. Brief owner: correct W-7 to the same facts. |
| m-2 | Minor | References | EN "Temperature and age" list, "±10 ppm/K in Vishay's best grade"; ES «en el mejor grado de Vishay»; `vishay-tnpw-e3` notes | The cited datasheet's p. 3 table also lists TNPU e3 thin-film chips at ±5 and ±2 ppm/K, so ±10 ppm/K is the best grade of the TNPW line, not Vishay's best. Write "in the best grade of Vishay's TNPW line" / «en el mejor grado de la línea TNPW de Vishay» (or "a precision grade"). |
| m-3 | Minor | Plan | `docs/briefs/tolerance-spread.md` §4 Schematic (accent `schLabel` "at (21, 5.6), anchor middle"), §4 Readouts, §4 `app-histogram` geometry ("height `round(count / yMax · H)`") | Step 4 deviations are recorded only in code comments: the accent nominal moved to (30, 5.6), `anchor="end"` (justified: verified above, `100 kΩ ±5 %` would reach it at phone size); the readout grid uses `minmax(min(100%, 180px), 1fr)`, one column on phones (justified: the range notes would break before their unit); every non-empty bin is at least 1 unit tall (`Math.max(1, …)`, recorded in DESIGN-PIXEL-ART but not the brief). The brief says "record any change of decision here first": add a "Step 4 deviations" paragraph like the step 3 one. |
| S-1 | Suggestion | Design | `src/app/schematic/schematic.ts` `SchBattery` (pre-existing, 00-07; out of scope) | The symbols agent's suspicion is right: the bottom lead (`M0 34 V40` for `battery`, `M0 26 V40` for `cell`) has a square cap that extends 1 unit (2 when highlighted) into the last plate's `rect.fill` (y 30–34 or 22–26), so under `dim` the 2 × 1 overlap composites twice (1 − 0.45² ≈ 0.80 instead of 0.55) and shows a darker seam. Follow-up: wrap the battery's drawing in `g.art` with `ART_STYLES` (as `schPot`), or butt-cap that lead, with a spec case. |
| S-2 | Suggestion | Code | `src/app/schematic/schematic.spec.ts` schInductor / schPot | The specs assert the `g.art` structure but not its effect; add a check that under `dim` the computed opacity is 0.55 on `g.art` and 1 on its paths and fills. |
| S-3 | Suggestion | Pedagogy | Both lessons, a few sentences over 30 words (ES «La vida bajo carga es…» 43 words, «La nota de Texas Instruments…» 39; EN the `R = R₀ · …` sentence 33) | SKILL §1 says split anything over 30; averages are within the 20-word aim. Optional split on the next content pass. |
| S-4 | Suggestion | Content parity | `content/es/01-passives/_module.md` summary (pre-existing) | Besides the «Resistencias» fixed below, the summary keeps the English «derating» and an em dash; consider «reducción de la potencia nominal» when module 01's later lessons land. |

### Fixed during verification

- `content/es/01-passives/_module.md` summary: «Resistencias, condensadores y
  bobinas» → «Resistores, …» (glossary rule: «resistor» is the part,
  «resistencia» the property).
- `ARCHITECTURE.md` §3 (same method that reproduces `main`'s 572 / 352 /
  3326 + 1553 lines, 8,542 lines of non-spec source and 28,184 words of
  lesson bodies): `i18n/ui.ts` 642 lines, `lesson/` 354, `widgets/` 4016
  lines plus 2038 of maths specs; "Roughly 9,800 lines of source" (9,790),
  "~34,000 words" (33,979; 01-01 is 2,713 EN / 3,082 ES words of body).
  The `core/`, `pages/`, `schematic/` and `ui/` figures already matched.
- `ARCHITECTURE.md` §4.3: `tolerance-spread` 15.5 kB, inside 5.6–22.8 kB.
- `ARCHITECTURE.md` §4.8 size table and note: `main.js` 314 / 88 kB → 328 / 92
  kB (measured); 01-01 lesson chunks 23.9 / 7.8 kB (EN), 27.4 / 8.9 kB (ES),
  `tolerance-spread` 15.5 / 5.3 kB, ranges unchanged.
- `ARCHITECTURE.md` §5.2: 43 prerendered routes; §5.5: 290 tests.
- `docs/ROADMAP.md` A7: 290 specs; module 01 note: the built instrument
  reproduces W-1 to W-4 (checked above).

**Ready to merge: no** (m-1, m-2, m-3 open).

### Re-verification (2026-11-04)

Branch at `46a36d1` ("Lesson 01-01 fixes: E-series band gaps, TNPW
wording, step 4 deviations"), on top of `2842b4d` (this section and the
docs counts).

| Check | Result |
|---|---|
| `pnpm content`, `pnpm build` (inside `flock`, fresh copy `/tmp/ver0101-dist2`) | Pass: 12 modules, 8 lessons × 2; glyphs 1537 all covered; 43 routes. `main` 328.40 / 91.69 kB; `tolerance-spread` 15.47 / 5.28 kB; 01-01 lesson chunks now 24.14 / 7.89 kB (EN) and 27.66 / 9.02 kB (ES), still inside the per-lesson range. The prerendered `/es/componentes-pasivos/` page carries the new summary. |
| `pnpm test:ci`, `pnpm check:contrast` | 12 files, 290 tests pass; 28 pairs × 2 themes pass, table current. |
| axe on the fresh copy | 0 violations, 43 routes × 4 theme states = 172 pages (light, system-dark, dark, light-forced all 0). |
| Hygiene | `git diff --check HEAD~1 HEAD` clean; the four changed files have no CR. |

| # | Status | Evidence |
|---|---|---|
| m-1 | **Closed** | Recomputed with the earlier script: E24 at ±5 % gaps 13→15 0.600 (4.40 % of 13.65), 16→18 1.79 %, 18→20 0.53 %, 24→27 1.79 %, 27→30 0.53 %, 56→62 0.17 %, 82→91 0.41 % (seven); E12 at ±10 % 12→15 2.27 %, 22→27 0.41 % (two); worst distance to the nearest listed value 7.42 % (E24) and 11.80 % (E12). Brief W-7 now states exactly these. EN and ES prose: "the bands nearly cover each factor of ten, but some neighbours leave a small gap"; 13.65 / 14.25 kΩ and the 4.4 % gap; a value of about 14 kΩ is about 7 % from the nearest E24 value (15 kΩ: 7.1 % of 14, 6.7 % of 15), "a little beyond the tolerance". Correct, the same in both languages, decimal commas in ES. |
| m-2 | **Closed** | EN "±10 ppm/K in the best grade of Vishay's TNPW line", ES «en el mejor grado de la línea TNPW de Vishay»: matches `vishay-tnpw-e3` (TNPW e3 ±50/±25/±15/±10 ppm/K, p. 1; the ±5 and ±2 ppm/K rows on p. 3 are TNPU e3) and the bibliography entry. |
| m-3 | **Closed** | Brief §4 "Step 4 deviations" matches the code: `schLabel` at `[x]="30" [y]="5.6"`, `anchor="end"` (`tolerance-spread.ts` template); `grid-template-columns: repeat(auto-fit, minmax(min(100%, 180px), 1fr))`; `Math.max(1, Math.round(Math.min(1, c / max) * height))` in `histogram.ts`, zero-count bins skipped; `yMax` at 1 % is 1.15 × 271 ≈ 312, as stated. |
| S-4 | **Closed** | ES `_module.md` summary quoted, no em dash, «reducción de la potencia nominal» (the glossary's term). |
| S-1, S-2, S-3 | Open, Suggestions | Unchanged; S-1 (`schBattery` dim seam) is a follow-up outside this change. |

Fixed during re-verification: `ARCHITECTURE.md` §4.8 note, 01-01 lesson
chunks 23.9 / 7.8 → 24.1 / 7.9 kB (EN) and 27.4 / 8.9 → 27.7 / 9.0 kB (ES),
as measured above.

**Ready to merge: yes.** No Blocker, Major or Minor finding is open in this
change's scope; three Suggestions remain.

## Verification: 00-07 Real sources: internal resistance and Thévenin (2026-10-30)

This is an independent check of branch `content/00-07-real-sources` at
`b9e525d` (five commits on `main` `d9ea7a1`), plus the trivial fixes listed
below, which are left uncommitted. I re-ran every gate, typed every worked
example into both instances in both languages, re-did the arithmetic, and
re-downloaded and re-read the sources from their published URLs instead of
relying on the implementers' reports.

**Ready to merge: yes.** No Blocker, Major or Minor finding is open. Eight
Suggestions are listed; four of them concern shared code or earlier lessons
outside this change.

### What changed

- New lesson `00-fundamentals/07-real-sources` (EN `real-sources`, ES
  `fuentes-reales`, 17 minutes, a maintainer-approved exception, brief D-23):
  five sections plus the opening, two `thevenin` instances (`source="aa"`
  and `source="divider"`), three `:::safety` callouts, two `:::key`, a
  closing `:::note`; 17 reference ids, the same in EN and ES.
- New instrument `src/app/widgets/thevenin/` (component, pure maths, 27-test
  spec), registered in `widget-registry.ts`; 30 new `ui.ts` keys in EN and ES.
- New shared code from step 3: `schBattery` and `schBox` in
  `schematic/schematic.ts` (spec 12 → 30 tests) and the `app-curve`
  primitive `ui/curve.ts` (10-test spec); `app-curve` `label` added to
  `SPOKEN_INPUTS` in `tools/check-glyphs.mjs`.
- 12 new sources in `content/bibliography.yaml` and `docs/BIBLIOGRAPHY.md`,
  00-07 notes on `kuphaldt-liec`, `mit-6002-2007`, `openstax-fisica-u2-es`,
  `hyperphysics-es`, six new BIBLIOGRAPHY §8 rows.
- `docs/briefs/thevenin.md` (binding, D-1 to D-30 with the 2026-10-30
  amendments to D-11 and D-23); glossary 00-07 section; ROADMAP (module 00
  7 of 7, A1, A2 note, §3.1 coin-cell rows), ARCHITECTURE, DESIGN-PIXEL-ART,
  README.

### Checks

| Check | Result |
|---|---|
| `pnpm build --verbose` (inside `flock`, copied to `/tmp/vf7-dist`) | Pass, before and after my fixes: content OK (7 lessons × 2), glyphs **1278** instrument strings all covered, **41 prerendered routes** (39 + the two 00-07 pages). `main` 325.54 kB / 90.84 kB. `thevenin` chunk 22.82 kB / 6.68 kB (it bundles `app-curve`); 00-07 lesson chunks 29.57 / 8.94 kB (EN) and 33.38 / 10.15 kB (ES). |
| `pnpm test:ci` | **10 files, 198 tests pass** (format 33, ohm-law 12, resistor-network 14, divider 16, kirchhoff 14, meter-loading 23, power-dissipation 19, thevenin 27, curve 10, schematic 30). |
| `pnpm check:contrast` | 28 pairs × 2 themes (+ `prefers-contrast: more`) pass; table current (the plot uses existing tokens only). |
| `pnpm check:glyphs` | 1278 strings, all covered; no `×`, `∞`, `≈`, `η` or subscripts in visible instrument text. |
| axe on the private copy | **0 violations**, 41 routes × 4 theme states = **164 pages** (light 0, system-dark 0, dark 0, light-forced 0), before and after my fixes. |
| Behaviour test (Playwright, outside the repo), EN and ES, both instances, keyboard only | **219 checks pass**, 0 fail, no console or page errors. Every number typed into the controls, value + note + tone of all four readouts: W-1 1.561 V "39 mV lost inside", 156 mA "short circuit: 6.4 A (computed)", 244 mW "9.5% of its 2.56 W maximum", 6.09 mW "efficiency 97.6%"; Load off (Space on the switch): 1.6 V "open circuit", 0 A (Isc note kept), 0 W "0%…", 0 W "no load", switch "Load: None", RL and its wires gone, no flow, filled marker and guide gone, hollow peak kept, Load control still rendered; 100 Ω → 1.596 V / 3.99 mV; 1k → 1.6 V / 400 µV; 9 V at 10 Ω 7.805 V, 6.09 W, 60.8%, 1.4 W, 81.3%; W-2 9.501 V "99.3 mV", 43.2 mA "4.17 A", 410 mW "4.1% of its 10 W", 4.29 mW 99%; NiMH at 10 Ω 1.196 V, 120 mA, 143 mW 1.2% of 12 W, 429 µW, Isc 40 A; W-3 at 0.25 800 mV / 800 mV, 3.2 A, 2.56 W 100%, 2.56 W 50% **plain**, Rint not hot, filled marker centred on the hollow one; mirror 2.5 / 0.025 both 846 mW; 0.24 → 49% **warn**, Rint hot; 0.1 → 2.09 W 81.6%, 5.22 W 28.6% warn; CR2032 off 3.2 V, on 1.6 V "1.6 V lost inside", 160 mA "320 mA (computed)", 256 mW 100%, 50% plain, peak at mid-plot; 100 Ω 2.909 V "291 mV", 29.1 mA, 84.6 mW 33.1%, 8.46 mW 90.9%; 25 Ω 2.286 V / 91.4 mA; typing 65 in Internal resistance selects Custom (radio, box name, `schSource` drawn), 100 Ω → 1.939 V, Isc 49.2 mA; W-5 9 V at 1 Ω 2.909 V "6.69 V", 2.91 A, 8.46 W 84.5%, 19.5 W 30.3% warn, Rint hot, spoken label ends "That is more than the load gets."; 1.8 → 2.34 A, 0.03 → 4.12 A; AA then 0.13 in Internal resistance → Custom, Isc 12.3 A, max 4.92 W; editing Voc selects Custom and keeps Rint; pressing Custom keeps values, a preset overwrites them; the battery load survives a trip through Divider. Divider instance: W-6 3 V "1.5 V lost inside", 300 µA "900 µA (computed)", 900 µW 88.9% of 1.01 mW, 4.5 mW 16.7% warn, drawing `Vth = 4.5 V`, `Rth = 5 kΩ`; 5k → 2.25 V, 450 µA, 1.01 mW 100%, 5.06 mW; off → 4.5 V, 4.05 mW "no load"; W-7 100 Ω / 100 Ω → 4.48 V, 2 mW 2% of 101 mW, 405 mW 0.5%; 10 k / 4.7 k → 2.18 V; divider state restored after a battery key. The 00-03 `divider` widget at its defaults with its load on shows 3 V, Output impedance 5 kΩ, 300 µA: the same numbers. Clamps: Voc 30 → 24 V, 0.5 → 1 V; Rint 0 → 10 mΩ, 1000 → 100 Ω; battery load 0 → 10 mΩ, 1M → 10 kΩ; Vin 30 → 24 V; R1 50 → 100 Ω; R2 4.8k → 4.7 kΩ (E24); divider load 10 → 100 Ω, 10M → 1 MΩ. Extremes (24 V / 10 mΩ / 10 mΩ: 12 V, 1.2 kA, Isc 2.4 kA, 14.4 kW; 1 V / 100 Ω / 10 kΩ: 990.1 mV, 99 µA, 980 nW): no `NaN`, `Infinity`, `∞`, `undefined`, `×` or `≈` in visible text. Keyboard: one radio group of six per instance (distinct names), arrows move through all six in order and wrap; Tab from the segment goes Voc box → slider → Rint box → slider → load switch → Load box → slider; Enter commits typed values; ES accepts decimal commas (`0,25`, `1,8`). Spoken labels read in full in EN and ES (canvas: plate + circuit + values; curve: range, peak, load, fraction; load-off forms). |
| Layout, 320 / 375 / 900 / 1280 px, light and dark, EN and ES | No horizontal page or widget overflow at any width. The segment is three rows of two (AA \| 9 V, NiMH \| CR2032, Custom \| Divider / Libre \| Divisor) at every width. Schematic and plot screenshots at 375 and 1280 px, both themes, for AA, 9 V at 10 Ω and 1 Ω, CR2032, Custom at the extremes, divider defaults and 1 MΩ parts: no visible label collisions (the only bounding-box contacts are stacked name/value lines and `0` / `10 mΩ`, `RL` / `10 kΩ` at the plot corners, which do not touch on screen); S-4 notes one edge case. ES «Tensión en los terminales» wraps to two lines at 375–1280 px with the row the same height as its neighbour (the note wraps too), so the brief's condition for keeping it holds. Forced colours: the curve and both markers turn `CanvasText`, hollow vs filled still distinct; reduced motion stops the wire flow; `prefers-contrast: more` matches. |
| The `+` on the 9 V battery | The step-3 agent kept the brief's position (−18, 8) and relaxed the spec to "glyph centre level with or above the first plate". For `battery` the first long plate is at y = 6, so the `+` sits level with it; for `cell` (plate at 16) it sits above it beside the lead. On screen both read clearly as the long-plate side and nothing collides with `Voc`. I accept it; S-3 asks for the brief's spec text to be amended to match. |
| Maths | Re-done by hand for every number in both lessons, brief §6 and the spec: 1.6/10.25 = 156.1 mA; 0.1561·0.25 = 39.0 mV; 1.561 V; 0.1561²·10 = 243.7 mW, ·0.25 = 6.09 mW; 1.6·100/100.25 = 1.5960 (3.99 mV); 1.6·1000/1000.25 (400 µV, 1.600 → "1.6 V"); 9.6·10/12.3 = 7.805 V, 6.092 W = 60.8 % of 10.017 W, 1.401 W inside, 81.3 %; 9.6·220/222.3 = 9.5007 V, 43.18 mA, 410.3 mW, 0.099/0.0432 = 2.29 Ω; 0.04/0.156 = 0.256 Ω; 0.25/10 MΩ = 2.5 × 10⁻⁸ = 0.0000025 %, "forty million"; 1.2/10.03 = 119.6 mA, 143.1 mW; 1.6²/1 = 2.56 W; 3.2 A, 800 mV; 1.6/2.75 = 0.5818 A → 846 mW (mirror); 9.6²/9.2 = 10.02 W; 1.44/0.12 = 12 W at 20 A; Isc 6.4 / 4.17 / 40 A; coin 320 mA, 3.2²/40 = 256 mW, 160 mA, 1.6 V; 3.2·100/110 = 2.909 V, 291 mV, 29.09 mA, 84.6 mW = 33.1 %, 90.9 %; ratios 1/20, 1/10, ×40; (3.279 − 2.429)/(0.097 − 0.000003) = 8.763 → 9 Ω; 2.429/25 = 97.2 mA; 3.2·25/35 = 2.286 V, 91.4 mA; 3.2·100/165 = 1.939 V, 3.2/65 = 49.2 mA; 1 mA·10 Ω = 10 mV; 9.6/3.3 = 2.909 A, 6.69 V lost, 8.46 W = 84.5 %, 19.46 W, 30.3 %; 9.6/4.1 = 2.34 A, 9.6/2.33 = 4.12 A, 2.34/0.44 = 5.3 ("more than five times"); 1.6/0.13 = 12.3 A, 2.56/0.52 = 4.92 W; divider 4.5 V, 5 kΩ, 3 V, 300 µA, 900 µW, 4.5²/20 k = 1.0125 mW, 88.9 %, heat 3.6 + 0.9 = 4.5 mW, 0.9/5.4 = 16.7 %, 450 µW equivalent (×10); 5 kΩ: 2.25 V, 450 µA, 4.556 + 0.506 = 5.06 mW; 81/20 k = 4.05 mW; 100/100: 4.4776 V, 2.005 mW, 101.25 mW, 1.98 % → "2%", 405 mW, 0.49 %; 5 k/10 MΩ = 0.05 %. Formulas in code match brief §5 (efficiency as RL/(RL + Rint), divider heat from the real R1 and R2, Isc = Vin/R1). The mirror argument P(k·Rint) = P(Rint/k) is stated and checked in the spec (case 10); the 50 % is derived in prose from equal current through equal resistances and is not attributed to any source. Guards: rint 0, rload 0, voc 0, rint + rload 0, r1 + r2 0, NaN inputs give no NaN; Infinity formats as `—`. |
| Sources (downloaded again into `scratchpad/vf7-pdfs` from the bibliography URLs; text per page with Ghostscript; curve pages rendered) | `energizer-ir-bulletin` v2.0: p. 1 1000 Hz test reads lower, 150–300 mΩ fresh with 5 mA / 505 mA 100 ms; p. 2 1.6 V − 1.0 A × 0.1 Ω = 1.5 V, "general guideline and not as a precise value"; fig. 2 about 0.13 Ω at 20 °C and about 0.4 Ω at −20 °C (top label misprinted "10", as noted). `energizer-lithium-coin-manual` p. 4: "starting IR of a 2032 battery is near 10 ohms … AA alkaline … near 0.25 ohms"; 1000 K drain, 50 ms 25 Ω pulse, (3.279 − 2.429) ÷ (.097 − .000003) = 9 Ω; 75 Ω pulse curve about 10 Ω fresh to about 65 Ω near 210 mAh; p. 1 3 V Li/MnO2; p. 3 cold; p. 6 swallowing. `energizer-alkaline-handbook`: p. 3 1.6–0.9 V; p. 9 fig. 10 about 0.13 / 0.2 / 0.65 Ω; p. 13 about 10 Ω, one to two seconds, about 1.5 V CCV; p. 14 coins/keys and "Short circuits may cause battery leakage which may result in bodily injury". `energizer-nimh-handbook` p. 6 "< 50 milliohms", 1.4 V → 1.2 V plateau; p. 14 "high currents if shorted … burns or ignition". `energizer-nh15-2500` p. 1: 1.2 V, 30 / 40 mΩ, ±20 %, 12 mΩ at 1000 Hz. `duracell-mn1500` p. 1 120 m-ohm @ 1 kHz; `duracell-mn1604` p. 1 1,700 m-ohm @ 1 kHz, p. 2 DC resistance curve about 2.3 → 3.1 → 4.1 Ω (30 mA 1 h / 250 mA 1 s), fresh voltages about 9.5–9.7 V. AIS/SDS alkaline 1225-Alk, NiMH 1225-NiMH and coin 1223: Section 7 p. 3 "Prolonged short circuit … safety release vent to open"; coin Section 7 p. 3 "Swallowing may lead to serious injury or death in as little as 2 hours … Immediately see doctor … Keep in original package until ready to use. Dispose of used batteries immediately.", Section 4 p. 2 "Do not induce vomiting or give food or drink. Seek medical attention immediately.", Sections 12–13 pp. 4–5 local regulations: the callout's first-aid and disposal sentences match. `wa-battery-burn-2021`: "Loose lithium-ion batteries can ignite if they touch coins or keys", a vape battery and coins in a pocket, skin grafts, the Director of Energy Safety on keys and coins shorting terminals. `kuphaldt-liec` ch. 10 (ibiblio copy): maximum power at load = Thevenin resistance; "does not coincide with maximum efficiency". `hyperphysics-es` "Teorema de Thevenin" (e = open-circuit voltage, r = e / short-circuit current) and "Fuentes de Voltaje y de Corriente"; `openstax-fisica-u2-es` §10.1 «Resistencia interna y voltaje de los terminales», ε − Ir; `mit-6002-2007` lecture notes list "Superposition, Thévenin and Norton". `fluke-80v-manual` figures (10 MΩ, 1.8 Ω, 0.03 Ω, 440 mA) are 00-05's, verified there; not reopened. Nothing from BIBLIOGRAPHY §8 is used for a figure; `csb-gp1272` is not cited (D-10). |
| Safety (brief §8, ROADMAP §3.1) | Callout 1 "Never short a battery" opens section 2 ("Measuring it with your meter") before the two readings; callout 3 "Keep coin cells away from children" sits directly before the first prose mention of a coin cell (no "coin cell"/CR2032 earlier in either body; the AA/9 V/NiMH key sentence omits CR2032); callout 2 "Shorted lithium-ion cells start fires" follows the left-of-peak paragraph and precedes W-5. EN and ES have the same three callouts in the same order with the same claims. No short-circuit measurement: Isc is always "computed", every state left of the peak is "simulation only" / "in the instrument only" / "Never try it". Bench steps only with a 10 Ω 1 W resistor on an AA (NiMH mentioned at 10 Ω) and 220 Ω 1 W on a 9 V, for a few seconds, probes on the terminals, resistor where nothing touches it, disconnected before the open-circuit reading. No bench step with a coin cell; Li-ion only in callout 2 with no figure and the power bank / protected-cell advice; no lead-acid, no recharging alkalines, no heating or cooling a cell. The instrument has no `danger` or `signal` tone and no state at 0 Ω. ROADMAP §3.1 amended consistently (Batteries row: CR2032 simulation-only preset; 00-07 callout row adds coin cells). |
| EN/ES parity, SKILL.md | Same sections, widgets with the same props, callouts, 17 references and numbers. ES: decimal commas throughout the body, NBSP before all 18 `%`, «…», tú; EN writes a space before all 18 `%`. No em dashes. Labels quoted in the prose match `ui.ts` in both languages (Terminal voltage / «Tensión en los terminales», "39 mV lost inside" / «caen 39 mV dentro», "open circuit" / «en vacío», "short circuit: 6.4 A (computed)" / «en cortocircuito: 6,4 A (calculada)», "max 2.56 W" / «máx. 2,56 W», Custom / «Libre», Divider / «Divisor», Heat in R1 and R2 / «Calor en R1 y R2», «Desperdiciado en el divisor»). New terms defined at first use and in the glossary (open-circuit voltage, terminal voltage, internal resistance, polarity, safety vent, short-circuit current, DC step, pulse, alternating current, logarithmic scale, maximum power transfer, efficiency, coin cell, Thévenin equivalent/voltage/resistance; tolerance as a one-line pointer). Earlier promises kept: 00-04 "a real battery sags a little" (39 mV, 3.99 mV); 00-05 "lower, because the battery's own resistance (lesson 07)" (2.34 A, 4.12 A) and the two readings with the same meter; 00-06 heat inside the battery (6.09 mW). |
| Code | Same idiom as `power-dissipation` and `meter-loading`: module-counter radio name, `linkedSignal` seeded through `parseValue` (fallback as the second argument) and clamped, local `clamp`/`fill`/tone/flow helpers, no cross-widget imports (the spec writes 00-03's formula inline), constants with source comments and the D-25 assumptions. `app-curve` is generic (no Thévenin maths; data units in, caller-formatted labels), `role="img"` with the spoken `label` as `aria-label` (decorative and `aria-hidden` when empty), no live region, nothing focusable. `schBattery`/`schBox` extend `SchSymbol`, use `SYMBOL_STYLES`, `currentColor`, whole units, even strokes, butt caps for the dashes; highlight and dim are covered by the spec. Prettier passes on every new or changed source file. The box sits one unit higher than the brief (allowed by §4). |
| Docs | ROADMAP status, module 00 (7 of 7), counts (69 / 62 to write, 66 / 59 new), A1, A2 note, §3.1, phase table; ARCHITECTURE tree, §4.4 `Curve`, §4.5 symbols, 41 routes, §5.5 glyph inputs; DESIGN-PIXEL-ART file table and non-colour cues; README: all match what was built. Stale figures fixed below. |
| Hygiene | `git diff --check` clean; edited files LF, no CR; `git status` shows only my six in-scope edits plus this file; no scratch page, screenshot or stray file in the repo, `content-generated/` or the build output (41 routes = 39 + 2). |

### Findings

| # | Severity | Area | Location | Recommendation |
|---|---|---|---|---|
| S-1 | Suggestion | Code | `src/app/ui/control.ts` `commitText` / `set` (shared, pre-existing) | Typing a value that clamps or snaps to the value already held (R1 at 100 Ω, type `50`) leaves the typed `50` in the box, even after blur, because `entry` is set to the string it already holds and the DOM is not rewritten. Reproduced in the 00-03 `divider` too. Write the formatted value to the input element directly (or force the signal) in a separate change. |
| S-2 | Suggestion | Design | `core/format.ts` `formatSI` (00-06 S-2, still deferred) | Readout notes wrap between number and unit ("2.56 / W maximum", «6,4 / A (calculada)») at 375 and 1280 px. A no-break space in `formatSI` would fix it everywhere. |
| S-3 | Suggestion | Plan | `docs/briefs/thevenin.md` §5 "Spec cases (step 3)", schBattery case 5 | The case still says the `+` has "y < the first plate's y"; the spec (and the drawing) put its glyph centre level with the 9 V battery's first plate. Amend the brief line to what shipped, which reads well on screen. |
| S-4 | Suggestion | Design | `thevenin.ts` plot with Custom Rint at 10 mΩ | The peak (and the load marker at 10 mΩ) sits on the plot's left edge, touching the `P` title, and its "max 14.4 kW" label starts at the axis. The brief accepts the edge case; consider moving the `P` title above the axis top or anchoring the label one marker-width right. |
| S-5 | Suggestion | Pedagogy | 00-03 `divider` "Wasted in the divider" vs 00-07 "Heat in R1 and R2" | With the load on, 00-03's readout still shows 4.05 mW (Vin²/(R1 + R2)) while 00-07 shows the real 4.5 mW. 00-07's prose only quotes 4.05 mW with the load off, so it is consistent; a reader comparing the two loaded instruments may wonder. Consider a note in 00-03 or 00-07 later. |
| S-6 | Suggestion | Content parity | `.claude/skills/course-writing/glossary.md`, 00-07 "terminal voltage" ES cell | The parenthetical «si el instrumento la acorta a «Tensión en terminales»…» is now moot: the long label shipped. Drop it. |
| S-7 | Suggestion | Code | `src/app/schematic/schematic.ts` (`SchSource`, `SchTerminal`, `SchWire` templates) | Prettier re-wrapped three untouched templates. Harmless, but it is churn outside the new symbols; fine to keep. |
| S-8 | Suggestion | Design | `thevenin.ts` battery family, `schBox` at (1, 1) | The box name's baseline is at canvas y = 6, so the tallest glyphs rise just past the canvas edge (visible because the canvas overflows into the screen padding). Readable at every width; a half-unit lower box or a name inside the box would keep it inside the canvas. |

### Fixed during verification

- `ARCHITECTURE.md` §3 (method reproduces `main`'s 463 / 351 / 444 + 218 /
  627 / 2372 + 1081 / 7,013 lines and 9,926 + 11,081 words exactly):
  `i18n/ui.ts` 463 → 572 lines, `lesson/` 351 → 352, `schematic/` 444 → 532
  lines plus 218 → 485 lines of spec, `ui/` 627 → 1004 lines plus a new
  274-line spec ("panel, control, readout, curve primitives"), `widgets/`
  2372 → 3326 lines plus 1081 → 1553 lines of specs; "Roughly 7,000 lines of
  source" → 8,500 (8,542); "~21,000 words" → ~28,000 (EN 13,289 + ES 14,895 =
  28,184, lesson bodies without front matter; 00-07 is 3,363 EN / 3,814 ES).
- `ARCHITECTURE.md` §4.3: per-instrument chunk "5.6–10.3 kB" → 5.6–22.8 kB.
  §4.8: per-lesson 7.8–22.4 / 2.7–6.8 kB → 7.8–33.4 / 2.7–10.2 kB,
  per-instrument 5.6–10.3 / 2.0–3.2 kB → 5.6–22.8 / 2.0–6.7 kB, with a dated
  note giving the 00-07 chunks and `thevenin` (which bundles `app-curve`).
- `ARCHITECTURE.md` §5.5: "143 tests" → 198, and the over-long line
  re-wrapped. `docs/ROADMAP.md` A7: "runs 143 specs" → 198 (its spec list was
  already updated).
- `content/bibliography.yaml` and `docs/BIBLIOGRAPHY.md` `energizer-coin-ais`:
  added the Section 7 "see doctor / original package / dispose immediately"
  sentences, Section 4 p. 2 ingestion first aid and Sections 12–13 disposal
  to the 00-07 module note, since the lesson's callout and reference note now
  use them (SKILL.md §4).
- Lessons: re-wrapped prose lines that ran to 85–126 characters or broke
  early (EN: the battery-symbol paragraph, the efficiency paragraph, the
  CR2032 paragraph, the coin-manual paragraph; ES: the same four places and
  "Son predicciones del modelo…"). Whitespace only; the word counts are
  unchanged. Rebuilt (41 routes), re-ran `test:ci` (198), contrast, glyphs,
  axe (164 pages, 0) and the behaviour test (219 pass).

#### Ready to merge: yes

## Verification: 00-06 Power, heat and thermal resistance (2026-10-28)

This is an independent check of branch `content/00-06-power-and-heat`: the
uncommitted working tree against `main`, untracked files included. I re-ran
every check, re-did every number and re-read every source myself rather than
trusting the implementers' reports.

**Ready to merge: no.** One Minor finding (m-1, a safety wording in the W-5
paragraph) is open. Everything else passes; five Suggestions are listed.

### What changed

- New lesson `00-fundamentals/06-power-and-heat` (EN `power-and-heat`, ES
  `potencia-y-calor`), six sections, one `power-dissipation` instance, two
  `:::safety` callouts, a `:::key` and a closing `:::note`; 10 reference ids.
- New instrument `src/app/widgets/power-dissipation/` (component, pure maths,
  19-test spec), registered in `widget-registry.ts`; 14 new `ui.ts` keys in
  EN and ES (`supply` and `power` reused).
- New sources `stackpole-cf`, `vishay-mbx-sma`, `cenelec-guide-29` (YAML and
  BIBLIOGRAPHY.md); 00-06 module notes on `ti-spra953`, `yageo-cfr`,
  `kuphaldt-liec`, `openstax-fisica-u2-es`, `hyperphysics-es`; six new
  BIBLIOGRAPHY §8 rows.
- `docs/briefs/power-dissipation.md` (binding brief, D-1 to D-21); glossary
  (00-06 section, planned θ row removed), ROADMAP and ARCHITECTURE updates.

### Checks

| Check | Result |
|---|---|
| `pnpm build --verbose` (inside `flock`, copied to `/tmp/vf6-dist`) | Pass: content OK (6 lessons × 2), glyphs **943** strings all covered, **39 prerendered routes**. `main` 319.36 kB / 89.43 kB. `power-dissipation` chunk 6.06 kB / 2.51 kB; 00-06 lesson chunks 19.24 kB / 6.03 kB (EN) and 22.33 kB / 6.78 kB (ES). Rebuilt after my fixes: same. |
| `pnpm test:ci` | **8 files, 143 tests pass** (format 33, ohm-law 12, resistor-network 14, divider 16, kirchhoff 14, meter-loading 23, power-dissipation 19, schematic 12). |
| `pnpm check:contrast` | 28 pairs × 2 themes (+ `prefers-contrast: more`) pass; table current. |
| `pnpm check:glyphs` | 943 instrument strings, all covered (θ through the JetBrains Mono Greek slice; `×` only in the `…Spoken` keys). |
| axe on the private copy | **0 violations**, 39 routes × 4 theme states = **156 pages** (light 0, system-dark 0, dark 0, light-forced 0), before and after my fixes. |
| Behaviour test (Playwright, outside the repo), EN and ES, keyboard only | **93 checks pass** (three clean runs on the final build; one earlier run had a single timing failure in the harness that did not reproduce). Every worked example typed into the controls, all four readouts (value, note, tone) checked: W-1 250 mW / 50 mA, 32 °C (θ = 128 °C/W), 57 °C "can burn skin" warn, 100% warn "of 250 mW at 25 °C"; W-2 (1 W by arrow key) 21 °C, 46 °C "middle of the body" plain, 25% signal; W-2b (`3.5`, ES `3,5`) 123 mW, 16 °C, 41 °C plain, 49% signal; W-3 1 W, 85 °C, 110 °C warn, 100%; W-4a 117 °C warn, 121.4% danger "of 206 mW at 85 °C", resistor `sch--hot`; W-4b 810 mW, 69 °C, 154 °C warn, 98.4% warn "of 824 mW", not hot; W-4c 155 °C warn at 70 °C, then 170 °C danger "above the part’s 155 °C limit", 121.4%; 1/4 W at 70 °C 102 °C; W-5 655 mW / 54.5 mA, rise and surface `—` danger with "past its rating: no maker data", 261.8% danger, hot, drawing shows 655 mW (never `—`); W-5 fix 56 °C, 81 °C, 65.5% warn; W-6 2.2 W, 880% / 220% and `—` (D-7). 5.01 V on the 1/4 W part: `—`, 100.4%. Clamps: supply 30 → 24 V, 0.2 → 1 V; ambient -5 → 10 °C, 200 → 150 °C (note "of 14.7 mW at 150 °C"); slider Home/End give 10 / 150 °C; Tab from the segment lands on the Supply box. ES: decimal comma, NBSP before `%`, «…» notes. No `NaN`, `Infinity`, `∞`, `undefined`, `×`, `≈` or `m°C` in visible widget text at 24 V / 10 Ω / 150 °C and at 1 V / 100 kΩ / 10 °C (spoken strings excluded). No console or page errors. No smoke, glow or animation state exists (D-1). |
| Layout, 375 / 900 / 1280 px, light and dark, EN and ES | No horizontal page or widget overflow anywhere. Drawing texts (`+`, `5 V`, `R`, `100 Ω`, `250 mW`): no bounding-box overlaps at any width. Screenshots: the loop as in `ohm-law`, the power label bottom right in the accent colour, the resistor and its value in the hot colour past 100 %. At 375 px the Rating used note "of 206 mW at 85 °C" wraps between `85` and `°C` (S-2). |
| Maths | Re-done by hand for every number in both lessons, the spec and brief §6: 5²/100 = 0.25 W; 32/0.25 = 128 and 85/1 = 85 °C/W; 0.25 · 85 = 21.25; 3.5²/100 = 122.5 mW, 49 %, 15.68 °C, 25 + 15.68 = 40.68 → 41 °C; 10²/100 = 1 W, 110 °C; (155 − 85)/85 = 0.8235, 205.9 mW, 121.4 %, 117 °C; 9²/100 = 810 mW, 823.5 mW, 98.36 %, 68.85 °C, 153.85 °C; 70 + 85 = 155; 85 + 85 = 170; (155 − 70)/128 = 0.6641 W = 664 mW; 70 + 32 = 102; 12²/220 = 654.5 mW, 54.5 mA, 261.8 %, 55.64 °C, 80.64 → 81 °C; 22²/220 = 2.2 W, 880 %, 220 %; 150 °C: 0.25 · 5/85 = 14.7 mW. The 1 W line: Ta + 85 · (155 − Ta)/85 = 155 for every Ta in (70, 155), checked in the spec at 71/85/100/120/150; the prose says "the numbers line up" and "by this estimate", never that the maker chose it, never that the 1/4 W part is fine to 0.66 W, and follows with "Follow the rating anyway". Derating formula in code matches `stackpole-cf` p. 3. Guards: `vin` 0, `r` 0, `r` ∞, NaN inputs, Ta 155/200 give no NaN; non-finite values format as `—`. |
| Sources (PDFs downloaded again from the bibliography URLs and read, pages rendered) | `stackpole-cf` (Rev. 27 May 2026): p. 1 CF14 0.25 W, CF1 1 W at 70 °C (350/600 V and 500/1000 V); p. 2 CF 14 body 6.00 × 2.30 mm, CF 1 11.00 × 4.50 mm; p. 3 derating 100 % to 70 °C, 0 at 155 °C, operating range -55 to +155 °C; p. 9 "Surface Temperature Rise", measurement point mid-body: at 100 % CF14 ends at 31.7 °C and CF1 at 85.2 °C by pixel reading, inside ±2 °C of 32 and 85. `yageo-cfr` (V.3) p. 3: same derating (70 → 155 °C), CFR-25 1/4 W at 70 °C, CFR 100 1 W. `vishay-mbx-sma` p. 8: 0207 about 85 K at 0.6 W (≈ 142 K/W), 0414 about 85 K at 1 W; p. 2 rise depends on heat flow into the board. `ti-spra953` (SPRA953D) §1 p. 2: θ = (junction − ambient) / power in °C/W, and the test board dominates, so it holds only for that mounting; Table 1-1. `cenelec-guide-29` (Ed. 1, April 2007): Fig. A.2 p. 17 bare metal 1 s ≈ 65–70 °C, 10 s ≈ 54.5–59 °C; Table A.1 p. 20 uncoated metal 51 °C 1 min, 48 °C 10 min, 43 °C 8 h. No ISO or IEC number is cited for a figure in either lesson. `openstax-fisica-u2-es` §9.5 and `hyperphysics-es` "Potencia Eléctrica" fetched: P = IV = I²R = V²/R, dissipated in a resistor. `kuphaldt-liec` vol. I ch. 2 "Resistors" (archived copy): "The power rating of any resistor is roughly proportional to its physical size." `usb-if-usb2` (added beyond D-18) carries the same note as 00-01 ("A USB port gives 5 V"), already verified for 00-01/00-04; I did not re-open the spec package (a zip). Nothing from BIBLIOGRAPHY §8 is used. |
| Safety (brief §8, D-19, ROADMAP §3.1) | Callout 1 "Resistors at their rating can burn you" / «Un resistor en su potencia nominal puede quemarte» sits in section 2 before the widget; callout 2 "Smoke means stop" / «Si sale humo, apaga» opens section 5 before W-5. Both give hazard, consequence and what to do, with no smoke temperature. Prose never suggests touch-testing, never says "safe to touch" (46 °C is "not harmless: it is above the 8-hour figure"), says the part stays hot after switch-off, the film is at least as hot as the surface and the board is not the maker's mounting; no overload-test recipe, no mains example, every supply ≤ 24 V; instrument clamps 1–24 V and 10–150 °C and never colours a temperature `signal`. One wording issue: m-1. |
| EN/ES parity, SKILL.md | Same six sections, the same callouts in the same order, the same widget line, the same 10 references and the same numbers. ES: decimal comma, NBSP before every `%` (21 of 21), «…», tú, auto, tomar. Labels quoted in prose match `ui.ts` in both languages. Every new term is defined at first use and in the glossary (ambient temperature, temperature rise, θ, surface temperature, carbon-film resistor, mounting, derating, burn threshold, headroom, transistor); regulator comes from 00-03. |
| Code | Same idiom as `meter-loading`: module-counter radio name, `linkedSignal` seeded through `parseValue` and clamped (R also E24-snapped), local `clamp`/`fill`, local tone and flow helpers (brief: D-6 of meter-loading), no cross-widget imports, θ, rating and burn constants with source comments, D-20 assumptions in the file comment. The deviation "surfaceTone is `danger` when the derated rating is 0" is acceptable: brief §5's edge-case table asks for exactly that at Ta ≥ 155 °C, and the ambient control cannot reach it. Prettier passes on every new source file and `ui.ts`/`widget-registry.ts`. |
| Docs | ROADMAP status, A8 θ sentence (now says 00-06 shows θ through JetBrains Mono, D-12), module 00 row and counts (6 of 7, 63/60 to write), critical path and phase table match what was built; ARCHITECTURE tree, 39 routes and §5.5 widget list match. Stale figures fixed below. |
| Hygiene | `git diff --check main` clean; untracked files LF, ending in a newline, no trailing spaces. `git status`: only the in-scope files. No `99-pd-scratch` page or other scratch file anywhere in the repo, `content-generated/` or the build output (39 routes = 37 + the two 00-06 pages). |

### Findings

| # | Severity | Area | Location | Recommendation |
|---|---|---|---|---|
| m-1 | Minor | Pedagogy (safety) | `content/en/00-fundamentals/06-power-and-heat.md:241` ("Take a 220 Ω, 1/4 W resistor across a bench supply set to 12 V") and ES `:265` («Toma un resistor de 220 Ω y 1/4 W conectado a una fuente…») | The imperative "Take…" reads as a bench instruction to run a 1/4 W part at 262 % of its rating, one line after "Never overload a part on purpose" (brief §8: the prose must not suggest overloading a part on purpose). Make it a hypothetical worked only in the instrument, e.g. "Suppose a 220 Ω, 1/4 W resistor sits across a bench supply set to 12 V… Try it in the instrument, not on the bench: pick 1/4 W, then type…" (ES «Supón que…; pruébalo en el instrumento, no en el banco»). |
| S-1 | Suggestion | Content parity | EN lesson, lines 117–261 (e.g. `:117` "100%", `:247` "261.8 %") | EN mixes "100%"/"49%"/"121.4%" (quoting the display) with "50 %", "121.4 %", "261.8 %" (prose and arithmetic); 00-05's EN prose writes a space throughout. Pick one style for EN prose. |
| S-2 | Suggestion | Design | `power-dissipation.ts` `ratingOf` note; `formatSI` output | At 375 px the note "of 206 mW at 85 °C" breaks between `85` and `°C`, because `formatSI` writes a plain space. Consider a no-break space between value and unit in readout notes (a `core/format.ts` change, so a separate one). |
| S-3 | Suggestion | Accessibility | `heatCircuitSpoken` / `heatOverSpoken` (`ui.ts`) | The drawing's spoken label says "121.4% of its rating" but not that this is past the derated rating, and at 170 °C does not say "above the part's 155 °C limit". The readouts carry both, so this is minor; consider one more spoken sentence for those states. |
| S-4 | Suggestion | Content parity | `.claude/skills/course-writing/glossary.md` 00-06 section, "power rating (at 70 °C or below)" | Second row for a term the 00-01 row already holds (the same pattern as the 00-05 S-2). Fold "at 70 °C or below; 00-06 adds the temperature" into the 00-01 row. |
| S-5 | Suggestion | Technical accuracy | EN `:190`, ES `:204` ("155 °C is also the hottest the maker allows the part to run at all") | `stackpole-cf` states an operating temperature range (-55 to +155 °C), not explicitly a surface or film limit. "The top of the maker's operating range" is closer to the datasheet; the D-8 note "above the part's 155 °C limit" is supported by `vishay-mbx-sma`'s 155 °C maximum film temperature, so no change is required. |

### Fixed during verification

- `ARCHITECTURE.md` §3 (method reproduces `main`'s 405 / 349 / 1921 + 804 /
  6,502 / 15,674 exactly): `i18n/ui.ts` 405 → 454 lines, `lesson/` 349 →
  351, `widgets/` 1921 → 2358 lines plus 804 → 1081 lines of specs (`core/`,
  `pages/`, `schematic/`, `ui/` unchanged); "Roughly 6,500 lines of source"
  → 7,000 (6,990); "~15,700 words of lesson prose" → ~21,000 (EN 9,912 +
  ES 11,073 = 20,985, lesson bodies without front matter).
- `ARCHITECTURE.md` §4.8: per-lesson chunk 7.8–17.5 kB / 2.7–5.7 kB →
  7.8–22.3 kB / 2.7–6.8 kB, with the date note (per-instrument range
  unchanged, `power-dissipation` 6.1 / 2.5 kB inside it). §4.3's
  "5.6–10.3 kB" stays right.
- `ARCHITECTURE.md` §5.5: "124 tests" → 143, and the line that ran past the
  wrap re-wrapped.
- `docs/ROADMAP.md` A7: "124 specs" → "143 specs", adding the
  power-dissipation arithmetic to the list.
- `content/bibliography.yaml` and `docs/BIBLIOGRAPHY.md` `usb-if-usb2`: added
  "00-06 (a USB port gives 5 V)" to Modules, since 00-06 now cites it
  (SKILL.md §4).
- Lessons: re-wrapped three prose lines that ran to 89–94 characters (EN
  "headroom" paragraph and "Where θ comes back"; ES «Dónde vuelve a aparecer
  θ»). Whitespace only; the word counts are unchanged. Rebuilt, re-ran
  `test:ci` (143), axe (156 pages, 0) and the behaviour test (93 pass).

#### Ready to merge: no

Open: m-1. With m-1 fixed in both languages (and nothing else changed), a
re-check of the two paragraphs, `pnpm build` and axe on the two 00-06 routes
is enough to turn this to yes.

### Re-verification after the m-1, S-1 and S-3 to S-5 fixes (2026-10-28)

The changes since the pass above: both lessons' opening and W-5 paragraphs
are now hypotheticals ("Suppose…", «Supón que…»), and W-5 adds "Try it in
the instrument, not on the bench" / «Pruébalo en el instrumento, no en la
mesa de trabajo»; EN writes a space before `%` throughout; the drawing's
spoken label adds `heatDeratedSpoken` when the power is past the derated
rating and `heatAboveMaxSpoken` when the surface is above 155 °C (two new
`ui.ts` keys, EN and ES); the glossary's second "power rating" row is folded
into the 00-01 row; "155 °C is also the top of the part's operating
temperature range" (ES «el tope del rango de temperatura de funcionamiento
de la pieza»).

| Check | Result |
|---|---|
| Both lessons re-read in full | No remaining invitation to build anything at or past a rating: the opening (5 V across 100 Ω, at the rating) and W-5 (12 V across 220 Ω, 262 %) are hypotheticals, and every other step is "type … in Supply" in the instrument. The two `:::safety` callouts are unchanged and still precede the hazards. EN and ES: the same six sections, callouts, widget line, 10 references and numbers; ES still has NBSP before all 21 `%`; EN has no `%` without a space. Labels quoted in prose still match `ui.ts`. |
| `pnpm build --verbose` (inside `flock`, copied to `/tmp/vf6-dist`) | Pass, **39 routes**; glyphs **943** strings, all covered (the two new keys end in `Spoken` and are exempt by name, so the count is unchanged). `power-dissipation` 6.26 kB / 2.57 kB; 00-06 lesson chunks 19.29 / 6.02 kB (EN) and 22.39 / 6.79 kB (ES). |
| `pnpm test:ci` | 8 files, **143 tests** pass. |
| `pnpm check:contrast` | 28 pairs × 2 themes (+ more) pass; table current. |
| axe on the private copy | **0 violations**, 156 pages (39 routes × 4 theme states). |
| Behaviour test (same script plus seven spoken-label checks) | **101 checks pass**, three clean runs. Two earlier runs each logged `net::ERR_NETWORK_CHANGED` console errors on resource loads in the EN pass (a host network change during the run); they did not reproduce, and every functional check passed in those runs too. Spoken labels: W-1 has no extra sentence; W-4a ends "That is past its derated rating of 206 mW at 85 °C." / «Eso está por encima de su potencia nominal reducida, 206 mW a 85 °C.» and does not mention 155 °C; W-4c at 85 °C adds both sentences, ending "Its surface is above the part’s 155 °C limit." / «Su superficie está por encima del límite de 155 °C de la pieza.»; W-5 (off the data) keeps the `heatOverSpoken` form. Layout at 375 / 900 / 1280 px, light and dark: no overflow, no label overlaps. |
| Code | The summary adds the sentences only within the data (`overRating`, `surface > T_MAX`), matching the readout tones. Prettier passes on the widget files, `ui.ts` and `widget-registry.ts`. |
| `ARCHITECTURE.md` figures, re-measured with the same method | Changed by the fixes, now updated: `i18n/ui.ts` 454 → 463 lines, `widgets/` 2358 → 2372 lines (specs unchanged at 1081), per-lesson chunk 7.8–22.3 → 7.8–22.4 kB (gzip max still 6.8 kB), `power-dissipation` 6.1 / 2.5 → 6.3 / 2.6 kB in the §4.8 note. Re-checked and still right: `lesson/` 351, about 7,000 lines of source (7,013), about 21,000 words (EN 9,926 + ES 11,081 = 21,007), 143 tests, 39 routes, per-instrument chunk 5.6–10.3 kB / 2.0–3.2 kB. |
| Hygiene | `git diff --check` clean; untracked files LF, newline-terminated, no trailing spaces; `git status --untracked-files=all` shows only the in-scope files (the two lessons, the brief, the three `power-dissipation` files and the eight modified tracked files, `docs/REVIEW.md` included). No scratch pages. |

| # | Status |
|---|---|
| m-1 | Resolved |
| S-1 | Resolved |
| S-2 | Deferred: needs a no-break space in `core/format.ts`'s `formatSI`, a shared change outside this lesson |
| S-3 | Resolved |
| S-4 | Resolved |
| S-5 | Resolved |

#### Ready to merge: yes (re-verification)

## Verification: 00-05 Using a multimeter (2026-10-28)

This is an independent check of branch `content/00-05-multimeter`: the
uncommitted working tree against `main`, untracked files included. I re-ran
every check and re-did every number myself rather than trusting the
implementers' reports.

**Ready to merge: yes.** No Blocker, Major or Minor finding is open in the
change's scope. Four Suggestions are listed below.

### What changed

- New lesson `00-fundamentals/05-multimeter` (EN `multimeter`, ES
  `multimetro`), with two `meter-loading` instances (voltage and current
  mode) and three `:::safety` callouts.
- New instrument `src/app/widgets/meter-loading/` (component, pure maths,
  23-test spec), registered in `widget-registry.ts`; 13 new `ui.ts` keys in
  EN and ES.
- New symbol `svg:g[schMeter]` in `schematic.ts`, with
  `schematic.spec.ts` (12 tests). `SchSymbol.klass` now filters empty
  classes (it used to emit `sch  sch--hot` with a double space when only
  `highlight` was set); the output is otherwise unchanged.
- New sources `fluke-80v-manual` and `fluke-17x-cal` (YAML and
  BIBLIOGRAPHY.md), richer `fluke-abc-safety` and `fluke-11x-manual` module
  notes, three new BIBLIOGRAPHY §8 rows.
- `docs/briefs/README.md` and `docs/briefs/meter-loading.md` (the binding
  brief, decisions D-1 to D-8); glossary, ROADMAP and ARCHITECTURE updates.

### Checks

| Check | Result |
|---|---|
| `pnpm build` (inside `flock`, copied to `/tmp/ver-dist`) | Pass: content OK, glyphs OK, **37 prerendered routes**, `main` 316.73 kB / 88.84 kB. `meter-loading` chunk 10.32 kB / 3.18 kB; 00-05 lesson chunks 15.15 kB (EN) and 17.51 kB (ES). |
| `pnpm test:ci` | **7 files, 124 tests pass** (format 33, ohm-law 12, resistor-network 14, divider 16, kirchhoff 14, meter-loading 23, schematic 12). |
| `pnpm check:contrast` | 28 pairs × 2 themes (+ `prefers-contrast: more`) pass; the table is current. |
| `pnpm check:glyphs` | 857 instrument strings, all covered. |
| axe on the private copy | **0 violations**, 37 routes × 4 theme states = 148 pages (light 0, system-dark 0, dark 0, light-forced 0). Re-run on both 00-05 routes after the formatting fix below: 0. |
| Behaviour test (Playwright, outside the repo), EN and ES, keyboard only | **102 checks pass.** Both instances render; the two mode groups and the range group have distinct radio names. V-1 (4.5 V / 4.5 V / -0.05% / 5 kΩ, signal), V-2 (type `10M` in R1 and R2: 3 V / 4.5 V / -33.33% / 5 MΩ, danger), V-2b (`1M`: 4.29 V / -4.76% / 500 kΩ, warn), back to 10k restores V-1. A-1 (8.98 mA / 9 mA / -0.18% / 16.2 mV, signal); A-2 (Supply `1.5`, ES `1,5`; Load `22`: 63 mA / 68.2 mA / -7.56% / 113 mV, warn); Range → A with the arrow key: 68.1 mA / -0.14% / 2.04 mV, signal, drawing shows `30 mΩ`. 24 V into 10 Ω on mA: Reading `OL` (danger) with the note "over 400 mA: use the A range" / «más de 400 mA: usa el rango A», Error and Burden `—`, drawing shows `OL`, spoken label says "It reads OL (…)"; the same on the A range reads 2.39 A, -0.3%. Supply clamps (30 → 24 V, 0.2 → 1 V). Per-mode state: R1 `1M` and Load `470` survive a mode round trip, the supply is shared (12 V → 12 mA in current mode), and switching instance 1's mode leaves instance 2 alone. Tab from the mode group lands on the Supply box. ES numbers carry the decimal comma and NBSP before `%`. No `∞`, `×`, `≈`, `NaN`, `Infinity` or `undefined` in visible widget text (spoken strings excluded). No console or page errors. |
| Layout, 375 / 900 / 1280 px, light and dark, EN and ES | No horizontal page or widget overflow anywhere. The nameplate height, the mode segment's position and the canvas height are identical in both modes at every width. No text overlaps in either drawing beyond the name/value line boxes that `schResistor` already shares. ES at 375 px: the shipped label «Caída del amperímetro» takes two lines, breaking between words (that readout row 112 px, the first row 94 px); 900 and 1280 px fit on one line. |
| Screenshots of both drawings | Voltage mode is the divider with the meter in RL's place, `4.5 V` label above the branch; current mode is one loop with `+` on the meter's left pin, `Rm` above, `1.8 Ω` below, the reading to the right. Pixel scan of the letter ink (device scale 4) against the body centre: **horizontal** offset V +0.48 unit, A +0.09 unit (under 1 CSS px at 1280 px); vertical offset V +1.5 units, A +1.0 unit (low; see S-1). |
| Maths | Re-done by hand for every number in both lessons and the spec (brief §5 formulas): 4.4978 V, 2000 ×, 3 V, -33.33 %, 4.29 V, 909 kΩ, -9.09 %, `500 kΩ / 10.5 MΩ` = 4.76 %, 100 kΩ → 0.99 %, 1001.8 Ω → 8.98 mA, -0.18 %, 16.2 mV, 23.8 Ω → 63.0 mA, 68.2 mA, -7.56 %, 113 mV, 22.03 Ω → 68.1 mA, -0.14 %, 2.04 mV, 720 mV, 22 / 1.8 ≈ 12, 5 A and 300 A, 5 A / 440 mA = 11.4. All match. The identity `Vread = Vtrue · Rin / (Zout + Rin)` holds on a 48-point grid in the spec. Guards: no NaN for `vin` 0, `r1 + r2` 0, `r2` 0, `rin` 0 or ∞, `rLoad` 0, `rLoad + rMeter` 0; non-finite values format as `—`. |
| Sources (PDFs downloaded from the bibliography URLs and read) | `fluke-80v-manual` (Rev. 2, 11/08): Table 14 p. 48 burden 1.8 mV/mA (60/400 mA), 0.03 V/A (6/10 A), 100 µV/µA (600/6000 µA); p. 43 fuses 44/100 A and 11 A, 1000 V FAST (also Table 8 p. 39); Table 18 p. 51 input 10 MΩ < 100 pF; p. 13 "the Meter acts like a short circuit"; p. 24 "Never place the probes across (in parallel with) …". `fluke-17x-cal` (PN 1600476, Rev. 4): p. 5 note 5 2 mV/mA, 37 mV/A (p. 6 note 6 misprints 2 mV/A, as recorded); p. 4 fuses 440 mA and 11 A, 1000 V FAST; p. 6 > 10 MΩ. `fluke-11x-manual`: Table 7 p. 17 Volts DC > 10 MΩ, ohms < 2.7 V dc open circuit and < 350 µA; Table 6 p. 16 continuity beeper on < 20 Ω, off > 250 Ω. `fluke-abc-safety` (1263690J_EN, printed 10/2012): Table 1 p. 2 CAT IV/III/II and "CAT 0 Electronic: protected electronic equipment"; p. 5 leads in the amps jacks across a source are a short circuit, so the amps inputs must be fused with the manufacturer's fuses; p. 7 Table 2. Every figure in the lesson traces to one of these at the cited place. Nothing from BIBLIOGRAPHY §8 is used: the lesson attributes "CAT 0" to Fluke's guide, not to IEC. References: 6 ids, the same in EN and ES, all resolve. |
| Safety (brief §8, ROADMAP §3.1) | The three callouts are present in brief order and placement, identical in EN and ES: "Measurement categories" ends "The meter and its jacks", before the first probing step; "Never put the meter in current mode across a source" and "Fused current jacks" come before "move the red lead to the mA jack". Prose says the course stays at ≤ 24 V DC on battery- and USB-powered electronics, never on mains, and that a CAT rating is not permission; current jacks are fused and should be checked before buying or using; replace only with the named type, never bridge. Nothing suggests measuring mains, opening a meter or shorting a source. The instrument has no misuse state (D-1); `vin` clamps to 1–24 V; no CAT or mains presets. |
| EN/ES parity, SKILL.md | Same four sections plus the closing note, the same callouts in the same order, the same two widget lines, the same references and numbers. ES uses the decimal comma, NBSP before `%`, «…», tú, "lazo" (as 00-04). Every new term is defined at first use and listed in the glossary (00-05 section, EN and ES); the ES instrument label «Caída del amperímetro» matches the glossary row and `ui.ts` (D-5). Prose that names controls uses the labels the widget shows. |
| Code | Same idiom as `ohm-law` and `divider`: module-counter radio names, `linkedSignal` seeded from `props()` through `parseValue` and clamped, `computed` readouts, `@if` per mode, `headingAlt` for a stable plate. Widgets do not import each other (D-6). `schMeter` matches brief §4 (pins, 24 × 24 staircase body, letter, name/value positions, `plus`), uses `SYMBOL_STYLES`, no `<circle>`; the spec checks closure, whole units, symmetry, `dim`/`highlight` classes. |
| Docs | ROADMAP status, A1 row, module 00 table, counts (5 done, 64/61 to write) and phase table match what was built; ARCHITECTURE tree, §3 text, 37 routes, §5.5 and §6 brief pointer match. Stale figures fixed below. |
| Hygiene | `git diff --check` clean; all new files LF, ending in a newline. Changes are only the in-scope files; untracked files are the two lessons, `docs/briefs/`, `schematic.spec.ts` and `widgets/meter-loading/`. No scratch files, screenshots or temp files in the repo; `dist/`, `.angular/`, `content-generated/` and `public/sitemap.xml` stay ignored. Prettier: every new source file now passes (the lesson `.md` files are not prettier-formatted, like every existing lesson on `main`); `schematic.ts` has prettier deviations only in lines that are the same on `main`. |

### Findings

| # | Severity | Area | Location | Recommendation |
|---|---|---|---|---|
| S-1 | Suggestion | Design | `src/app/schematic/schematic.ts`, `SchMeter` letter (`y="25"` vertical, `y="5"` horizontal) | The letter's ink sits about 1.5 units (V) and 1 unit (A) below the body centre; horizontal centring is within half a unit. Brief §4 asked to tune `y` so the cap height centres. Try `y="24"` / `y="4"` and re-check the ink against the body centre at 1280 px. |
| S-2 | Suggestion | Content parity | `.claude/skills/course-writing/glossary.md`, "short circuit" | The term now has two rows: the 00-03 row (status changed to "defined in 00-05") and a new row in the 00-05 section. Keep one row so the glossary has one entry per term. |
| S-3 | Suggestion | Technical accuracy | `content/en/00-fundamentals/05-multimeter.md:137` and ES `:149` (callout 2, first sentence) | "On its mA and A jacks, the meter is a few ohms or less" is true for the mA and A ranges, but the µA ranges use the same jack at about 100 Ω (said one paragraph earlier). Say "On its mA and A ranges" / «En sus rangos de mA y A». |
| S-4 | Suggestion | Code | `src/app/schematic/schematic.ts` (pre-existing lines 186, 271, 354) | Out of scope: prettier would reflow three blocks that are unchanged from `main`. Format the file in a separate tidy-up if the repo wants prettier-clean sources. |

### Fixed during verification

- `src/app/widgets/meter-loading/meter-loading.ts`: ran `prettier --write`
  (whitespace and line breaks only; the repo's `.prettierrc` applies and
  the sibling `kirchhoff` files pass). Rebuilt, re-ran `test:ci` (124 pass),
  axe on both 00-05 routes (0) and the behaviour test (102 pass).
- `ARCHITECTURE.md` §5.5: restored the test count, now 124 tests.
- `ARCHITECTURE.md` §3: `i18n/ui.ts` 357 → 405 lines, `lesson/` 347 → 349,
  `schematic/` 374 → 434 lines plus a 214-line spec, `widgets/` 1360 → 1885
  lines plus 804 (was 536) lines of specs (`core/` re-measured, unchanged at
  596 + 269); "Roughly 5,000 lines of source" → 6,500 (`.ts`/`.html`/`.scss`
  under `src/`, specs and generated code excluded: 6,456); "~11,200 words of
  lesson prose" → ~15,700 (lesson bodies without front matter, EN 7,425 +
  ES 8,246; the same method gives 11,274 on `main`).
- `ARCHITECTURE.md` §4.3 and §4.8: per-instrument chunk 5.3–8.5 kB /
  1.8–2.9 kB → 5.6–10.3 kB / 2.0–3.2 kB; per-lesson chunk 7.8–14.0 kB /
  2.7–4.8 kB → 7.8–17.5 kB / 2.7–5.7 kB (from `pnpm build --verbose`,
  2026-10-28), with the update date noted.
- `docs/ROADMAP.md` §1 diagram: "00 finish (04–07)" → "00 finish (06–07)".
- `docs/ROADMAP.md` A7 row: "89 specs" → "124 specs", naming the
  meter-loading arithmetic and the `schMeter` symbol.

#### Ready to merge: yes

### Re-verification after the S-1 to S-3 fixes (2026-10-28)

The only changes since the pass above: `SchMeter` now places its letter
through a `baseline` computed (4 units below the body centre for `V` and
`A`, 6 for the taller fallback `Ω`), with the spec updated; the duplicate
"short circuit" glossary row is gone; callout 2 says "mA and A ranges" /
«rangos de mA y A».

| Check | Result |
|---|---|
| `pnpm build` (inside `flock`, copied to `/tmp/ver-dist`) | Pass, 37 routes. |
| `pnpm test:ci` | 7 files, **124 tests** pass (schematic spec 12). |
| `pnpm check:contrast` | 28 pairs × 2 themes (+ more) pass; table current. |
| `pnpm check:glyphs` | **856** strings, all covered. The drop from 857 is explained: the tool checks every string literal and static attribute value in `src/app/schematic`, and the fix replaced the static `y="25"` and `y="5"` attributes with `[attr.y]` bindings (−2) and added the `'Ω'` literal in `baseline` (+1). I confirmed this by logging every checked string on a copy of the tree, with and without the two static attributes: the only difference is `"25"` and `"5"`, and the `'Ω'` entry comes from line 251. |
| axe on the private copy | **0 violations**, 148 pages (37 routes × 4 theme states). |
| Behaviour test (same script) | All 102 checks pass, EN and ES, at 375 / 900 / 1280 px, light and dark. |
| Letter centring (pixel scan, device scale 4) | V: horizontal +0.48 unit, vertical +0.58 unit (was +1.5); A: +0.09 and 0.00 (was +1.0). Both under 1 CSS px at 1280 px, and the screenshots look centred. `Ω` is not drawn on any page; its spec case renders. |
| S-2, S-3 | One "short circuit" row remains (00-03 section, "defined in 00-05"). EN line 137 and ES line 149 read "On its mA and A ranges" / «En sus rangos de mA y A». |
| Hygiene | `git diff --check` clean; prettier passes on the new source files (lesson `.md` files are not prettier-clean, like the existing lessons); `git status` shows only the in-scope files and no stray files. |

| # | Status |
|---|---|
| S-1 | Resolved |
| S-2 | Resolved |
| S-3 | Resolved |
| S-4 | Deferred: out of scope (pre-existing prettier deviations in `schematic.ts`) |

#### Ready to merge: yes (re-verification)

### PR #6 review fixes (2026-10-28)

The independent PR review of `de0bda2` returned CHANGES NEEDED with one
Minor (m-1) and five Suggestions. The changes since then, in the working
tree: the EN "Two 10 MΩ resistors" paragraph says "the same order as the
meter's 10 MΩ" (ES matched: «del mismo orden que los 10 MΩ del
multímetro»); voltage mode no longer draws a junction dot at (25, 7), where
only the wire meets the meter's pin; current mode keeps the dot at (14, 13),
a real three-way T (comment added); `ARCHITECTURE.md` §3 and this file (my
edits, below).

| Check | Result |
|---|---|
| `pnpm build --verbose` (inside `flock`, copied to `/tmp/ver-dist`) | Pass, 37 routes. `meter-loading` 10.28 kB / 3.17 kB. |
| `pnpm test:ci` | 7 files, **124 tests** pass. |
| `pnpm check:contrast` | 28 pairs × 2 themes (+ more) pass; table current. |
| `pnpm check:glyphs` | **855** strings, all covered. The drop from 856 is the removed `<svg:g schJunction [x]="25" [y]="7" />`: the tool checks each template element's text, and that element contributed one (empty) entry. Logging every checked string on copies of `HEAD` and the working tree, the only difference is that one `""` entry in `meter-loading.ts`. The added HTML comment and the lesson edits add nothing. |
| axe on the private copy | **0 violations**, 148 pages (37 routes × 4 theme states). |
| Behaviour test (same script) | All 102 checks pass, EN and ES, 375 / 900 / 1280 px, light and dark. Letter centring unchanged (V +0.48 / +0.58 unit, A +0.09 / 0.00). |
| Schematic screenshots | Voltage mode: dots only at (14, 7) and (14, 13), none at the meter's top corner. Current mode: the ground tap at (14, 13) keeps its dot. No label collisions. |
| `ARCHITECTURE.md` figures, re-measured on the final tree with the method that reproduces `main`'s numbers | `schematic/` 444 lines plus a 218-line spec, `widgets/` 1921 lines plus 804 of specs (fixed, m-1; my earlier 434 / 214 / 1885 were measured before the S-1 and prettier passes). Re-checked and still right: `core/` 596 + 269, `ui.ts` 405, `lesson/` 349, about 6,500 lines of source (6,502), about 15,700 words (7,426 + 8,248), 124 tests, 37 routes, per-instrument chunk 5.6–10.3 kB / 2.0–3.2 kB (5.57–10.28 / 1.96–3.17), per-lesson chunk 7.8–17.5 kB / 2.7–5.7 kB. |
| Hygiene | `git diff --check` clean, LF throughout; `git status` (untracked files included) shows only `ARCHITECTURE.md`, the two lessons and `meter-loading.ts` (plus this file); no stray files. |

| # | Status |
|---|---|
| m-1 (ARCHITECTURE §3 line counts) | Resolved |
| S-1 (EN "the same size as the meter") | Resolved |
| S-2 (two-way junction dot at (25, 7)) | Resolved |
| S-3 (this file said "prettier passes on the new files") | Resolved: both Hygiene rows now say new source files, and note that lessons are not prettier-formatted |
| S-4 (`control.ts` keeps the raw typed text when a clamp lands on the value already held) | Deferred: out of scope, pre-existing in `Control`, reproduces on `main` |
| S-5 (IEC marking "CAT O" for circuits not connected to mains) | Deferred: out of scope, needs IEC 61010-2-030 to be checked (BIBLIOGRAPHY §8) |

My earlier S-4 (pre-existing prettier drift in `schematic.ts`) also stays
deferred.

#### Ready to merge: yes (PR #6 review fixes)

## Verification: A7 quality gates (2026-10-27)

This is an independent check of branch `infra/a7-quality-gates`: the
uncommitted working tree against `main` (`b29ece8`), untracked files
included. I re-ran every check and did not take the implementers' reports on
trust. Mutations ran in `/tmp` copies of the working tree, never in the repo.

**Ready to merge: yes** (third pass, below). m-1, m-2 and S1–S4 are all
resolved and re-verified. No Blocker, Major or Minor finding is open in this
change's scope.

### Third pass: m-2 and full regression (2026-10-27)

The only changes since the second pass: a callout check in
`build-content.mjs` and `check-glyphs.mjs`, one line each in README
"Quality gates" item 1 and ARCHITECTURE §5.1, and the line count (623,
which matches `wc -l`). Mutations ran in a fresh `/tmp/verify3-wt` copy.

| Check | Result |
|---|---|
| m-2 cases (each script run on its own) | Both scripts exit 1 with `file:line: ::widget directives are not allowed inside a :::callout; close the callout first` on: a valid `::widget{type="divider" vin="9"}` inside `:::note` (line `:197`); an indented one inside `:::warning` (`:198`); a malformed one inside `:::key` (`:197`); a valid one inside an ES `:::note` (`es/…:208`). I checked every line number against the file. Both pass, as they should, on: a `::widget` inside a ```` ``` ```` fence within a callout; a mid-line mention inside a callout; a widget directly after a closed callout. `:::notes` is not a callout kind, so it is prose in both scripts and the widget after it is checked as normal. Both scripts accept the same kinds (`note`, `warning`, `key`, `safety`), matching `CALLOUT_KINDS`. |
| Regressions | The missing-`}`, unknown-type and non-numeric mutations still fail with the same messages. Baseline content and glyph runs pass. |
| `pnpm build` (inside `flock`, copied to `/tmp/a7-verify3-dist`) | Pass: content OK, glyphs "649 … all covered", 35 routes, `main` 314.44 kB / 88.14 kB, no warnings. |
| axe on the private copy | **0 violations**, 140 pages (light 0, system-dark 0, dark 0, light-forced 0). |
| `pnpm test:ci`, `pnpm check:contrast` | 5 files and 89 tests pass. Contrast: 28 pairs × 2 themes (+ more) pass, and the table is current. |
| Lockfile | `pnpm@9.15.0 install --frozen-lockfile` passes in the fresh copy. |
| Hygiene | `git diff --check` is clean. No working-tree text file contains `\r`, and no `git ls-files --eol` entry is CRLF. Every changed or new file ends with a newline. The new doc lines stay within 80 columns. The status has the same 36 entries as the second pass (24 modified, 12 new). |

#### Ready to merge: yes (third pass)

### Second pass: re-verification of the fixes (2026-10-27)

Same method, run on the whole working tree: a fresh build and axe run,
tests, contrast, the 642-state `main`-vs-branch comparison, new mutation
cases for the new error paths in a fresh `/tmp/verify2-wt` copy, and a CRLF
scan.

| Check | Result |
|---|---|
| `pnpm build` (inside `flock`, copied to `/tmp/a7-verify2-dist`) | Pass: content OK, glyphs "649 … all covered", 35 routes, `main` 314.44 kB / 88.14 kB. |
| axe on the private copy | **0 violations**, 140 pages (light 0, system-dark 0, dark 0, light-forced 0). |
| `pnpm test:ci`, `pnpm check:contrast` | 5 files and 89 tests pass. Contrast: 28 pairs × 2 themes (+ more) pass, and the table is current. |
| Lockfile | `pnpm@9.15.0 install --frozen-lockfile` passes in the fresh copy, and `test:ci` there runs 89 tests. |
| Displayed output, `main` vs branch | 642 snapshots per build, **20 differ**. They are the same 20 as in the first pass, all intended ("1000 mV"/"1,000 mV" → "1 V", 90 times; "-0%"/"-0 %" → "0%"/"0 %"). Nothing else changed. |
| Prerendered HTML | The citations differ from `main` only by the dropped `rel="noopener"` and the 00-03 Yuasa note (EN and ES). The footer now has `rel="license"` on the CC link and no `noopener` anywhere (0 on every lesson page). |
| New error paths (`build-content.mjs` **and** `check-glyphs.mjs`, each run on its own) | Both exit 1 with `file:line: malformed ::widget directive; …` on: a missing `}`; a space before `{`; an indented line (spaces or a tab); trailing text after `}`; a `::widgets{` typo; and the same in ES (`es/…/03-voltage-divider.md:68`, which I checked against the file). They pass, as they should, on: malformed and indented `::widget` lines inside a ```` ``` ```` fence; a `::widget{…}` mention in the middle of a prose line; a baseline build. `::Widget{` and `:widget{` also pass, because they do not start with `::widget`, and marked renders them as text. That is an acceptable limit. **A `::widget` line inside a `:::note … :::` callout is not covered (m-2):** a valid-looking `::widget{type="dividr" vin="9"}` there passes both scripts, and the generated lesson holds `<p>::widget{type=&quot;dividr&quot; vin=&quot;9&quot;}</p>`. A *malformed* one inside a callout passes `build-content.mjs` but fails `check-glyphs.mjs` (`:197`), so `pnpm build` still stops on that case. Regressions: unknown type, non-numeric prop and `×` in visible text still fail. |
| S1 | A bad `--pix-font` order now prints `glyph check failed: --pix-font is VT323, Iosevka Charon Mono, JetBrains Mono but …` with no stack trace, exit 1. A corrupt `glyph-coverage.json` prints `glyph check failed: Expected property name …`, exit 1. |
| CRLF | No working-tree text file (tracked or untracked, binaries excluded) contains `\r`. No `git ls-files --eol` entry is CRLF. `git diff --check` is clean, and every changed or new file ends with a newline. |
| Docs | The README "Adding an instrument" step 3 and "Quality gates" item 1, and ARCHITECTURE §5.1, describe the malformed-line rule and its message exactly as the code throws it. The `widget-props.mjs` header describes the two fail-safe surprises correctly, and I checked both against the code. No prose line added by the change goes past 80 columns. |

#### Resolution

| # | Status | Evidence |
|---|---|---|
| m-1 | **Resolved** | See "New error paths": every malformed shape I raised now fails in both scripts with `file:line`, and fences and mid-line mentions are left alone. |
| S1 | Resolved | `loadCoverage()` now runs inside `main()`, so errors print as a clean message (above). |
| S2 | Resolved | The 00-03 parenthetical now lists 11.8 V at rest = 0 %, 10.5 V in a capacity test, 13.0–14.5 V while charging and the 14.4 V charger peak. Those are exactly the four figures in the 00-03 notes (EN and ES). The YAML and BIBLIOGRAPHY.md agree word for word. |
| S3 | Resolved | `app.html` drops `noopener` from both footer links and keeps `rel="license"`. No `noopener` remains in `src/`. |
| S4 | Resolved | The `widget-props.mjs` header now explains the `?? '…'` and template-only cases. |

#### New finding

| # | Severity | Area | Location | Recommendation |
|---|---|---|---|---|
| m-2 | Minor | Build gate | `tools/build-content.mjs` `toBlocks()`, the callout loop (lines inside `:::kind … :::` go straight to `marked`) | A `::widget` line inside a callout skips the type and prop checks and ships as literal text. That is the same failure as m-1, by a different route, and a lesson author could easily write one ("Try it: ::widget{…}" inside a `:::note`). `check-glyphs.mjs` already catches the malformed form, so the two scripts disagree. In the callout loop, fail on any inner line whose trimmed start is `::widget`, with `file:line` (e.g. "widgets cannot go inside a :::callout; put the ::widget line before or after it"). Add a line to README "Quality gates" and ARCHITECTURE §5.1. |

#### Fixed during verification (second pass)

- In the first pass I rewrapped `course-reviewer.md:29` and ARCHITECTURE
  §5.5 badly: each edit left a line of more than 100 columns. Both are now
  rewrapped properly. ARCHITECTURE's spoken-text sentence is re-flowed with
  the wording unchanged.
- `ARCHITECTURE.md` §3 and §5.1: `build-content.mjs` went from 607 to 614
  lines with the m-1 fix. Both counts are updated.

After these edits, `git diff --check` is clean and the files are LF.

#### Ready to merge: no (second pass)

m-2 is open. It is a small check in the callout loop of `build-content.mjs`,
plus one line each in README and ARCHITECTURE §5.1. Route it to the
implementer, then re-verify the in-callout cases (valid and malformed) and
re-run the malformed-line cases. Nothing else is open.

### First pass

**Verdict then: no.** One Minor finding was open (m-1). Every other claim
held.

### What changed

- **Unit tests.** `ng test` now runs through `@angular/build:unit-test`
  (Vitest, jsdom). The new devDeps are `vitest` ^4.0.8 (resolves to 4.1.12)
  and `jsdom` ^27.1.0 (27.4.0). There are new `test:ci`, `check:glyphs` and
  `check:contrast` scripts. The ohm-law, resistor-network and divider maths
  moved into pure `*-math.ts` files with specs, and `format.spec.ts` is new.
  The Kirchhoff spec gained readout and range-corner cases.
- **`core/format.ts`.** The SI prefix is now picked after rounding, and no
  formatter can print "-0".
- **Build gates.** `tools/widget-props.mjs` is wired into `build-content.mjs`,
  which also tightens three bibliography rules. `tools/check-glyphs.mjs` and
  `tools/glyph-coverage{.json,-gen.mjs}` are new, and `pnpm build` now runs
  the glyph check between content and `ng build`. `tools/contrast-table.mjs`
  is new, and the DESIGN-PIXEL-ART table now sits between generated-block
  markers.
- **CI.** `build.yml` gains `checks` and `axe` jobs, a dist artifact, a
  concurrency group and a Playwright cache.
- **Content.** The 00-03 Yuasa note (EN and ES) now gives 10.5 V, and the
  BIBLIOGRAPHY.md row and the YAML `modules` changed to match. The citations
  in `lesson-sources.ts` no longer carry `rel="noopener"`.
- **Docs.** README "Quality gates", ARCHITECTURE §3, §5.1, §5.5 and §6,
  ROADMAP A7, A8 and §5, DESIGN-PIXEL-ART, CLAUDE.md and
  `course-reviewer.md`.

### Checks run

| Check | Result |
|---|---|
| `pnpm build` (inside `flock`, copied to `/tmp/a7-verify-dist` in the same lock) | Pass. Content OK, glyph check "649 instrument strings … all covered", 35 routes prerendered, `main` 314.46 kB / 88.11 kB, no warnings. A fresh copy of the working tree with no `content-generated/` also builds with pnpm 9.15.0 (the `packageManager` version CI and the Dockerfile use). |
| axe on the private copy | **0 violations**: 35 routes × 4 theme states = 140 pages (light 0, system-dark 0, dark 0, light-forced 0). |
| Claim 1: unit tests | `pnpm test:ci`: 5 files, **89 tests**, all pass (format 33, ohm-law 12, resistor-network 14, divider 16, kirchhoff 14). They also pass in a `/tmp` copy that has no `content-generated/`, so `pnpm content` is not needed first. I broke the code five ways, and each time `test:ci` exited 1: ohm flow offset (1 test failed), the format prefix fix reverted (1 failed, "1,000 Ω" vs "1 kΩ"), `unsignedZero` removed (4 failed), divider `iLoad` using R2 (1 failed), parallel branch current (3 failed). |
| Claim 2: maths extraction | `solveOhm`, `powerLevel`/`ohmFlow`, `solveNetwork`/`networkFlow`, `solveDivider`/`errorTone`/`dividerFlow` match the removed component code expression for expression (guards, thresholds, log offsets). The component templates are unchanged. I compared the specs with the lesson prose myself. **00-01**: 19.1 mA (and 19,1 mA in ES), 13.6 mA / 40.9 mW, 100 mA / 2.2 W / 8.8 × 1/4 W, 10 W. **00-02**: 5.7 kΩ / 1.58 mA, 825 Ω, 1 V + 9 V, 100 Ω and 10 Ω from ten and a hundred 1 kΩ, 15 kΩ from three 10 kΩ, half the heat each, 0.01 % and 9 %. **00-03**: 4.5 → 3 V, 4.48 V, 4.05 mW / 405 mW, 5 kΩ, 4.5 · 10/15, a 5 kΩ load halves it, a 500 kΩ load costs ≈ 1 %, the 10× and 100× rules, 3.06 / 2.34 V, 15.5 V, 2.13 kΩ, 5.1 V at 24 V, 2.88 / 3.2 kΩ / 2.18 V / 24.2 %. **00-04**: 5 V, 4/1/5 mA, "in 5 mA = out 5 mA", KVL 0 V, the reversal (4 V, −1 mA, −3 mW), and the turning point at 4.5 V. ES states the same figures with decimal commas. The only ES-only numbers are in reference notes (1,9 / 2,3 V, 90 %), and EN has them too. |
| Claim 3: displayed output, `main` vs branch | I wrote a Playwright script and ran it on a `main` build (`/tmp/a7v-main`) and on this branch. On all 8 lesson pages (EN and ES) it clicks every radio and checkbox, presses the add and remove buttons, and puts 18 values (including 999.95, 9.995, 0, −1, 0.0001, 1M and 48) into every field of all four widgets. That is 642 snapshots per build, each holding the widget text, every `aria-label`/`aria-valuetext`, inline styles (`--travel`, flow `animation-duration`) and input values. **20 snapshots differ.** In every one the difference is an intended fix: "1000 mV" / "1,000 mV" becomes "1 V" (Kirchhoff VA and KVL readouts at 1 V, 45 + 45 occurrences), and the divider's "-0%" / "-0 %" becomes "0%" / "0 %" (EN and ES). Nothing else changed. |
| Claim 4: widget props and bibliography | Every error names the file and line, and I checked each line number against the file (EN 00-03 `:66`, ES `:68`). The build **fails** on: an unknown type; an unknown prop (`foo`, and `R1` because case matters); a non-numeric value (`10q`, `""`, `1e3`); a duplicate attribute; an unparsable attribute (`r1=10k`, `r1='10k'`); a missing `type`. In widget code it fails on `this.props()` stored in a field, on `Object.keys(this.props())`, and on a computed key `this.props()[this.k]`, each with `file:line`. In the bibliography it fails on `modules: [""]`, `["   "]`, `[3]`, `titleStyle: bold`, and `es:` on the `lang: es` entry `floyd-2007-es`. It **passes** `titleStyle:` (null), and the generated content is byte-identical to leaving the key out. It also passes `modules:` (null) and `es:` (null) on a `lang: es` entry. Gap: m-1. The derived schema is ohm-law v/r/i, resistor-network supply, divider vin/r1/r2/rload, kirchhoff v1/v2/r1/r2/r3, all numeric. |
| Claim 5: glyphs | The rule in `check-glyphs.mjs` matches DESIGN-PIXEL-ART §Glyph coverage: VT323, then Greek (U+0370–03FF) through JetBrains Mono, then ∥ and arrows (U+2190–21FF) through Iosevka. `×` and U+2080–209C always fail, and spoken text is exempt. I re-ran `glyph-coverage-gen.mjs` in a `/tmp` copy (network). The regenerated JSON is **identical** to the committed file (VT323 527 code points, JetBrains Mono 663, Iosevka 6275). The JSON agrees with all 13 rows of the doc's coverage table and with "· ± ° ² … — are VT323, ≈ only in Iosevka". I also checked independently with fontTools on the VT323 `latin` woff2 downloaded from gstatic: Ω absent; µ, ×, · present. **Mutations that fail:** `×` in `IDEAL_HEADING`, `R₁` in `en.widget.reset`, `≈` in `es.widget.reset`, `×` in a visible `[heading]` binding, and a formatter that emits `₥`. Swapping or dropping a family in `--pix-font` also fails (the order guard). **Mutations that pass, as they should:** τ → ∥ in visible text, `× ₁ ≈` in a `…Spoken` key, and `×` in the `headingLabel` (spoken) binding. |
| Claim 6: contrast | `pnpm check:contrast` passes: 28 pairs × 2 themes, plus the `prefers-contrast: more` overrides. Regenerating the table rewrites nothing, and the table is **identical** to `git show main:docs/DESIGN-PIXEL-ART.md` (31 lines). I worked out four ratios by hand in Python: `#4d4b40`/`#e3dfcf` 6.56, `#9db0a5`/`#1a1f1c` 7.31, `#8a3f12`/`#d6dec0` 5.38, `#ffb05c`/`#0f1313` 10.35. All four match the table. Exit 1 on a lighter light-theme accent (`#c08040`: "Tone accent (light): 2.04 < 4.5", and the table is stale). Exit 1 on a hand-edited ratio. Exit 1 on a `prefers-contrast` override that fails (`--pix-lcd-muted: var(--pix-lcd)`, 1.00 in both themes). Exit 2 with a clear message on `rgb(…)`. |
| Claim 7: CI workflow | Read through: `permissions: contents: read` and nothing broader; every job sets up its own Node (`.nvmrc`). pnpm comes from `packageManager` in `build` and `checks`; `axe` needs no pnpm. The artifact path is right: `upload-artifact@v4` with `path: dist/electronics` stores the folder's contents, and downloading to `dist/electronics` puts `browser/` and `prerendered-routes.json` back side by side, so `axe-check.mjs dist/electronics/browser` finds `../prerendered-routes.json`. `dist` has no dotfiles, so v4's default of skipping hidden files loses nothing. The cache key is per OS and Playwright version, and on a cache hit `install-deps` still installs the system libraries. **Simulation:** I made a working-tree copy with the build output laid out as the download would be (`dist/electronics/{browser,prerendered-routes.json,3rdpartylicenses.txt}`). Then I ran the job's own `npm install --prefix $RUNNER_TEMP/a11y … playwright@1.63.0 @axe-core/playwright@4.13.0` into an empty `/tmp` prefix (installed: playwright 1.63.0, @axe-core/playwright 4.13.0, axe-core 4.13.0), ran `playwright install chromium`, and ran the job's exact `axe-check` command: **0 violations, 140 pages**. |
| Claim 8: content | The EN and ES 00-03 notes add the 10.5 V capacity-test figure (the source text quoted in the 2026-10-02 review: "fully discharged when the voltage reaches 10.5 volts"). It backs the body's "about 11 V when it is nearly flat and powering a load". The YAML `modules` item and the BIBLIOGRAPHY.md row agree word for word. On the ES page: «una prueba de capacidad la da por totalmente descargada a 10,5 V». |
| Claim 9: citations | I compared the `Sources` sections of all 8 prerendered lesson pages, `main` vs branch. They are identical apart from the removed `rel="noopener"` and the 00-03 note above (EN and ES). Citation `<a>` elements have no `target`, so `noopener` had no effect. See S3. |
| Claim 10: docs | README "Quality gates" (commands, job table, pinned versions, regenerating the generated files), ARCHITECTURE §5.1/§5.5/§6, ROADMAP A7 (status with the open items: axe runs in CI only, required checks not yet set), A8 (done) and §5, DESIGN-PIXEL-ART (§Contrast generated note, §Glyph coverage "Enforced", checklist items 6 and 8), CLAUDE.md steps 3 and 4, and `course-reviewer.md`: all match the behaviour above. `pnpm test` watches only in a TTY (the builder's `watch` default), as README says. ARCHITECTURE §3 counts are right: `build-content.mjs` 607, `core/` 596 + 269-line spec, `widgets/` 1360 + 536 lines of specs (160 + 113 + 118 + 145). `lesson/` 347 and `ui.ts` 357 are unchanged. The Dockerfile runs `pnpm build` after a full (dev-inclusive) install, so the glyph check also gates the image. |
| CLAUDE.md Angular rules | Pass. The touched components still use `computed()`, `linkedSignal()`, `input()` and `inject()`. The new code is plain functions and `as const` lookup tables. No `standalone`, OnPush, `any`, `ngClass`/`ngStyle`, `@HostBinding`/`@HostListener` or `mutate`. Templates are unchanged, so keyboard behaviour and layout at 375/900/1280 px are unchanged, and the 642-state comparison shows the same behaviour. |
| Lockfile and devDeps | A `/tmp` copy of the working tree installs with `pnpm install --frozen-lockfile`, with both the local pnpm and `pnpm@9.15.0`, and no warnings. ARCHITECTURE §2 lists and justifies `vitest` 4.x and `jsdom` 27.x. Playwright and axe stay out of the repo. |
| Repo hygiene | `git diff --check` is clean. All changed and new text files are LF with a final newline. The untracked files are exactly the 7 new `src/` files (math, specs) and the 5 new `tools/` files. Ignored files are only the usual build output. Prettier: `build-content.mjs` is now clean. `divider.ts`, `ohm-law.ts` and `lesson-sources.ts` were already flagged on `main` (templates) and are no worse. |

### Findings

| # | Severity | Area | Location | Recommendation |
|---|---|---|---|---|
| m-1 | Minor | Build gate | `tools/build-content.mjs` `toBlocks()` (`WIDGET_RE`); the same regex in `tools/check-glyphs.mjs` `checkContent()` | Some directive lines are not recognised as directives at all: one missing its `}` (`::widget{type="divider" vin="9" r1="10k" r2="10k"`), one with a space before `{` (`::widget {type="dividr" …}`), and an indented one. Each goes to `marked` as a paragraph. The build passes, the page shows the literal `::widget{…}` text with no instrument, and the new type and prop checks never run (I tried all three in `/tmp`; each exited 0). Outside a fenced block, make any line whose trimmed start is `::widget` and that does not match `WIDGET_RE` fail with `file:line` ("malformed ::widget directive; write ::widget{type="…" …} on its own line"). Add it to the failure lists in README "Quality gates" and ARCHITECTURE §5.1, and add a mutation case. |
| S1 | Suggestion | Code | `tools/check-glyphs.mjs:90` (`const COVER = loadCoverage()` at module top level) | When the `--pix-font` guard fails, the error is thrown at import time, outside `main().catch`. Node prints a raw stack trace instead of the script's "glyph check failed: …" line. The exit code is still 1, so the gate holds. Call `loadCoverage()` inside `main()`. |
| S2 | Suggestion | References | `content/bibliography.yaml` and `docs/BIBLIOGRAPHY.md`, `yuasa-powersports-manual`, Modules "00-03 (…)" | The 00-03 parenthetical names only the 10.5 V figure, but the 00-03 note also uses 11.8 V, 13.0–14.5 V and 14.4 V from this source. The 00-04 parenthetical lists every figure. Either list all the figures for 00-03 too, or drop the parenthetical, as before. |
| S3 | Suggestion | Code (consistency) | `src/app/lesson/lesson-sources.ts:36` vs `src/app/app.html:53,57` | Citation links dropped `rel="noopener"`, which does nothing without `target="_blank"`. The two footer links still carry it, also without a target. Either convention is fine; pick one. |
| S4 | Suggestion | Code (docs) | `tools/widget-props.mjs` | A key read as `parseValue(this.props()['k'] ?? '…', …)` counts as text, so its numeric check is skipped. A key read only in a template is unknown, so lessons that use it fail. Both fail safe: neither lets a bad value through silently. One line in the header saying so would save the next widget author a surprise. |

### Fixed during verification

- `.claude/agents/course-reviewer.md:29`: rewrapped a 106-column line the
  change introduced to the file's 80-column wrap.
- `ARCHITECTURE.md` §5.5 and §6, `README.md` (bibliography step): rewrapped
  three prose lines the change pushed past 80 columns. The wording is
  unchanged.
- `tools/axe-check.mjs` header: the install line now pins
  `playwright@1.63.0 @axe-core/playwright@4.13.0` and says these are the CI
  versions, which matches README "Quality gates". This is a comment only;
  `node --check` passes, and axe on `/es/fundamentos/divisor-de-tension`
  still reports 0 violations.

After these edits, `git diff --check` is clean and the files are still LF.

### Ready to merge: no

m-1 is open. It is a small change to `build-content.mjs`, plus one line each
in README and ARCHITECTURE §5.1. Route it to the implementer, then re-verify
the malformed-directive cases. S1–S4 do not block the merge.

## Verification: A5 references in content (2026-10-21)

This is an independent check of branch `infra/a5-references`: the
uncommitted working tree against `main` (`0f1cd46`), untracked files
included. I re-ran every check and did not take the implementers' reports on
trust.

**Ready to merge: yes** (second pass, below). m-1 to m-3 and S1–S7 are
resolved and re-verified against the rendered HTML and the docs. No Blocker,
Major or Minor finding is open in this change's scope.

### Second pass: re-verification of the fixes (2026-10-21)

Same method, run again on the whole working tree: a fresh build and axe run,
the full mutation suite plus new cases in a new `/tmp` copy, the `es:`
fixture, Playwright, and a read of every changed doc.

| Check | Result |
|---|---|
| `pnpm build` (inside `flock`, copied to `/tmp/a5-verify-dist`) | Pass, 35 routes, no warnings. Lesson chunks 7.84–13.96 kB raw, 2.71–4.82 kB transfer. |
| axe on the private copy | **0 violations**, 140 pages (light 0, system-dark 0, dark 0, light-forced 0). |
| Mutation suite (38 cases, `/tmp/a5-mut2`) | All 32 first-pass cases still behave as before. New: `titleStyle: "bold"` fails; `titleStyle: "quoted"` on a textbook passes; `section: es` without `lang: es` fails, and so does `lang: es` on a `textbook`, so the check runs **both ways**; `http://[::1` (passes the regex, fails `URL.canParse`) fails; a URL with a stray `%zz` passes, and `shortUrl()` catches the `decodeURI` error. |
| `es:` fixture | Unchanged: the alternate shows only on the ES page, inside `<span lang="es">`, after the note. |
| Playwright, 8 pages × 375/900/1280 × light/dark | No horizontal scroll and nothing past the viewport. Focus and contrast are as in the first pass (outline 4.55:1 / 6.60:1, notes 5.20:1 / 7.38:1, links 5.79:1 / 8.20:1). My script flagged 00-01 and 00-02 only because they now have no quoted title to measure, which is expected: `bu-403`, the one article they could show, is not cited there. |
| Leak check | None of "high-efficiency", "through-hole", "surface-mount, sizes", "Spanish edition", "00-03 cross-link" reaches `dist`. My grep matched "current and resistance" only in 00-01's own summary. |

#### Resolution

| # | Status | Evidence |
|---|---|---|
| m-1 | **Resolved** | Titles are now the documents' own: "*WP7113ID T-1 3/4 (5mm) Solid State Lamp*", "*Carbon Film Resistors, General Purpose, CFR Series*", "*General Purpose Chip Resistors, RC_L series*" (checked in the 00-01 and 00-04 HTML). `ti-ne555` is "*xx555 Precision Timers*"; `phet-cck-es` is "*Kit de Construcción de Circuitos: CD*" (the URL is the DC sim). The descriptors moved to `comment`. |
| m-2 | **Resolved** | New optional `titleStyle: italic \| quoted`, validated and resolved at build into `BibEntry.titleStyle`; the component only reads it. Set to `italic` on `kuphaldt-liec`, `yuasa-powersports-manual`, `tek-xyz`, `kitchin-counts-2006`, `mit-6002-2007` and `kicad-9-docs`. Rendered: *Lessons in Electric Circuits* and *Technical Manual: Powersports Batteries* are italic on all their pages, and "BU-403: Charging Lead Acid." stays quoted. Documented in README, ARCHITECTURE §5.1, the YAML header and the compiler's JSDoc. |
| m-3 | **Resolved** | `openstax-fisica-u2-es` now has only author, title, URL and `lang`, with the chapter map in `comment`. `hyperphysics-es` and `phet-cck-es` lost their "Spanish …" editions. No rendered §6 field holds English text. |
| S1 | Resolved | "Type PR 5184.", "Document 0318-Alk.", "Vols. I–VI.", "Primer", "Application note" (rendered on 00-03 and 00-04). |
| S2 | Resolved | See the mutation cases above. |
| S3 | Resolved | `lesson.link` is gone from `ui.ts`. The build adds `URL.canParse`, and `shortUrl()` no longer has a fallback string. |
| S4 | Resolved | ES 00-03: «con 11,8 V o menos en reposo está descargada» (rendered). |
| S5 | Resolved | `ti-slay054` Modules is "10 (thermistors)" in both `BIBLIOGRAPHY.md` and the YAML. |
| S6 | Resolved | The README example is quoted, and README says "Values are double-quoted strings". |
| S7 | Resolved | The SKILL §4 example is now a fenced block, and ARCHITECTURE §6 is re-wrapped. Two SKILL lines over 80 columns remain (line 3, the front-matter description, and a URL at line 285); both predate this change. |

#### Fixed during verification (second pass)

- `README.md` and `ARCHITECTURE.md` §5.1 said only "`section: es` requires
  `lang: es`" / "`section: es` entries have `lang: es`", but the build
  enforces both directions. Both now say the two "go together (each requires
  the other)", which matches the compiler's JSDoc and its error message.
- `ARCHITECTURE.md` §3 line counts, again to the working tree:
  `build-content.mjs` 311 → 545 (stale since this change began), `core/`
  570 → 575, `i18n/ui.ts` 361 → 357, `lesson/` 351 → 347. §4.8 per-lesson
  chunk 7.8–13.8 kB → 7.8–14.0 kB (13.96 kB); transfer 2.7–4.8 kB still
  holds.

`git diff --check` is clean, all files are LF, and the only untracked files
are still `content/bibliography.yaml` and `src/app/lesson/lesson-sources.ts`.

#### Ready to merge: yes (second pass)

### First pass

**Verdict then: no.** Three Minor findings were open (m-1 to m-3), all about
how bibliography entries are transcribed and styled. The pipeline,
validation, rendering, accessibility and lesson notes all passed.

### What changed

- **New** `content/bibliography.yaml`: 60 entries (15 + 18 + 6 + 8 + 4 + 9,
  BIBLIOGRAPHY §1–§6), keyed by the BIBLIOGRAPHY ids. `es:` links:
  `floyd-buchla-2019` → `floyd-2007-es`, `sedra-smith-2020` →
  `sedra-smith-2006-es`, `franco-2015` → `franco-2005-es`.
- **`tools/build-content.mjs`** loads and validates the bibliography,
  validates and resolves each lesson's `references:` (id or `{ id, note }`),
  rejects `references:` in `_module.md`, and checks EN/ES cite the same id
  set. Resolved entries go into the per-lesson modules only, never into
  `curriculum.ts`.
- **New** `src/app/lesson/lesson-sources.ts` (`LessonSources` +
  `Citation`), wired into `lesson-page.html` after the body and before the
  pager. Types in `content.types.ts`; three new strings per language in
  `ui.ts`.
- **Lessons 00-01 to 00-04, EN and ES**: `references:` with 3–7 ids each
  and notes in the lesson's language.
- **Docs**: ROADMAP A5 marked done and the §1 exception closed; BIBLIOGRAPHY
  intro rewritten; SKILL §4/§7/§8 replace the interim rule; README and
  ARCHITECTURE document the format; `course-reviewer.md` gains a References
  check.

### Checks run

| Check | Result |
|---|---|
| `pnpm build` (Node v22.23.2, inside `flock`, copied to `/tmp/a5-verify-dist` in the same lock) | Pass. 35 routes prerendered. `main` 314.49 kB / 88.22 kB. Lesson chunks 7.78–13.82 kB raw, 2.70–4.80 kB transfer (they now carry their resolved references). No warnings. |
| `tools/axe-check.mjs` on the private copy | **0 violations**: 35 routes × 4 theme states = 140 pages (light 0, system-dark 0, dark 0, light-forced 0). Also 0 on the `es:` fixture build below. |
| Validation, mutation tests (32 cases in a `/tmp` copy of the repo, never in the repo) | All behave as claimed. The build **fails** on: an unknown id (EN, and ES only); a duplicate id; a malformed item (number, nested list); `references:` not a list; an unknown key in an item; an empty note; an item with no id; an unknown bibliography key; a bad or missing `section`; a missing `title`; `es:` to a missing id, to an English entry, to itself, or not a string; a non-kebab id; a non-http(s) URL or one with a space; `lang: fr`; `modules` not a list; `comment` not a string; an entry that is not a mapping; invalid YAML; a duplicated YAML key; EN/ES id sets differing; `references:` in either `_module.md`. It **passes** a bare-id item, a numeric `year`, and EN/ES with the same ids in a different order (the docs say "same ids", never "same order"). Gap: S2. |
| Generated data | `modules`, `comment` and `es` (the id) appear in no generated lesson module. `curriculum.ts` has no `references`. No bibliography text reaches `dist`: "Undated", "REVIEW m-", "released Nov", "Design Science" are absent. |
| Fidelity, YAML against BIBLIOGRAPHY.md | I compared all 60 entries field by field, including the 12 entries the lessons cite, the 3 `es:`-linked pairs and all 9 §6 entries. Authors, titles, editions, publishers, years, ISBNs/DOIs/document numbers and URLs match. Verification remarks moved to `comment` (Yuasa "Undated (file published 2017)", Fluke's Simplified Chinese label, Energizer's validity date, Sedra's and Franco's release notes, IPC licensing). `kuphaldt-liec` promotes "maintained by All About Circuits" to `publisher`, which is fair. Problems: descriptors inside `title` (m-1), italic/quoted style (m-2), English editorial text in §6 rendered fields (m-3). |
| Rendered HTML of the 8 lesson pages | Each page has one `<section aria-labelledby>` with an `h2` after the last body heading and before the pager; heading levels never skip (h1 → h2/h3 → h2). Entry order follows the front matter. Every citation is wrapped in `<span lang="en">` (correct on ES pages too); `rel="noopener"` on every link; link text is host + path with `%20` decoded. No double periods ("Inc.", "LLC.", "3rd ed.", "13.ª ed." are handled). No "En español:" line appears, which is right: none of the 12 cited entries has `es:`. |
| `es:` rendering, fixture | In the `/tmp` copy I cited `floyd-buchla-2019` (bare id) and `franco-2015` (with a note) in 00-01 EN and ES and rebuilt. The EN page shows no alternate. The ES page shows `En español:` followed by the Floyd 8.ª ed. and Franco 3.ª ed. citations in `<span lang="es">`, after the note when there is one. |
| Notes against BIBLIOGRAPHY.md and lesson bodies | Every figure agrees. 00-01: 5 V; LED 1.9 V typ., 2.3 V max at 10 mA (body "about 2 V"); CFR-25 1/4 W at 70 °C, Table 1; RC0603 1/10 W at 70 °C. 00-02/00-03: Fluke > 10 MΩ, Table 7 (body "10 MΩ"). 00-03: Fender Input 1 = 1 MΩ; Yuasa 11.8 V at rest flat, 13.0–14.5 V charging, charger 14.4 V (body "about 11 V … under load", "up to about 14.4 V"); BU-403 13.8–14.7 V; ATmega328P ≤ 10 kΩ. 00-04: USB §7.2.1 bus-powered hub; 12.6 V resting, 13.0–14.5 V (body "about 14 V", "about 12.6 V"); BU-403 12.6 V ≈ 90 %; Energizer: not rechargeable, leak or burst, do not mix types, replace all at once (matches the safety callout). ES uses decimal commas throughout (1,9; 2,3; 11,8; 13,0–14,5; 14,4; 13,8–14,7; 12,6). EN and ES notes say the same thing; ES adds "en inglés" to Kuphaldt, which is useful. Voice: short, plain, no em dashes, no tells. One ES wording nit: S4. |
| Coverage of the interim figures | Every lesson-tagged figure in the BIBLIOGRAPHY Modules column is cited by the lesson it names: `usb-if-usb2` (00-01, 00-04), `kingbright-wp7113id` (00-01, 00-04), `yageo-cfr`, `yageo-rc-l` (00-01), `fluke-11x-manual` (00-02, 00-03), `fender-tm-twin-reverb`, `microchip-atmega328p` (00-03), `yuasa-powersports-manual`, `bu-403` (00-03, 00-04), `energizer-alkaline-ais` (00-04). Every lesson has at least two references (3–7). `ti-slay054` lists "00-03 cross-link" but carries no figure (S5). |
| Layout, keyboard, contrast (Playwright, light and dark, 8 lesson pages × 375/900/1280 px) | 48/48 pass: no horizontal scroll and no element of the sources block past the viewport (long URLs wrap with `overflow-wrap: anywhere`). Titles render italic and quoted titles upright, as coded. Tabbing reaches the first source link with `:focus-visible` and a 2 px solid outline (outline contrast 4.55:1 light, 6.60:1 dark). Note text contrast 5.20:1 light and 7.38:1 dark; links 5.79:1 and 8.20:1. I checked a 375 px screenshot of the 04 sources block by eye. |
| CLAUDE.md Angular rules | Pass. `input.required()`, `computed()`, `inject()`, `@for`/`@if`, `[class.quoted]`, inline templates and styles. No `standalone`, OnPush, `ngClass`/`ngStyle`, `@HostBinding`/`@HostListener`, `any` or `mutate`. `new URL()` runs at prerender and in the browser alike. |
| Docs consistency | README, ARCHITECTURE §3/§4.3/§5.1/§6, SKILL §4/§7/§8, BIBLIOGRAPHY intro, ROADMAP §1/A5/§3 step 7/§5 and `course-reviewer.md` match the build: same field list, same error list, "same ids" (not same order), `modules`/`comment` never rendered, "En español" only on ES pages for entries with `es:`. No stale "interim", "until A5", "proposed keys" outside the historical REVIEW sections. Fixed during verification: stale ARCHITECTURE line counts and lesson-chunk sizes, the ROADMAP A5 list of `es:` alternates, a code comment (below). |
| Repo hygiene | `git diff --check` clean; all changed and new files LF with a final newline. Untracked files are exactly `content/bibliography.yaml` and `src/app/lesson/lesson-sources.ts`. `content-generated/` stays git-ignored and untracked. `package.json` and the lockfile are unchanged (the YAML parser is gray-matter's own `js-yaml`). |

### Findings

| # | Severity | Area | Location | Recommendation |
|---|---|---|---|---|
| m-1 | Minor | References | `content/bibliography.yaml`: `kingbright-wp7113id`, `yageo-cfr`, `yageo-rc-l` (rendered today on 00-01 and 00-04); `ti-ne555`, `phet-cck-es` (latent) | Editorial descriptors were folded into `title`, so they render in italics as part of the document's title: "*WP7113ID T-1 3/4 (5mm) Solid State Lamp (high-efficiency red LED)*", "*… CFR Series (through-hole)*", "*… RC_L series (surface-mount, sizes 0075 to 2512)*". BIBLIOGRAPHY.md keeps them outside the italics. `phet-cck-es` merges two titles ("*CD* and *CA*") into one with an English "and". Keep `title` to the document's own title. Either drop the descriptors (the lesson notes already say what each part is) or add a rendered, upright field for them (e.g. `description`), and document it in README and the YAML header. |
| m-2 | Minor | References / Code | `src/app/lesson/lesson-sources.ts:6-11` (`ITALIC_TITLES` by section); entries `kuphaldt-liec` (all 8 pages), `yuasa-powersports-manual` (00-03, 00-04); latent `tek-xyz`, `kitchin-counts-2006`, `mit-6002-2007`, `kicad-9-docs` | Italic or quoted is chosen by `section`, but BIBLIOGRAPHY's own format italicises standalone works in §2 and §5 (a book, a manual, a primer, a handbook, a course) and quotes only articles and notes. So *Lessons in Electric Circuits* and *Technical Manual: Powersports Batteries* render as "quoted" article titles. Make the style per entry: for example an optional `title_style: italic | quoted` (default by section), set on these six entries, and documented in README and the YAML header. |
| m-3 | Minor | References / Content parity | `content/bibliography.yaml` §6: `openstax-fisica-u2-es` (`container`, `edition`), `hyperphysics-es` (`edition`), `phet-cck-es` (`edition`) | Rendered fields hold English editorial text inside a `lang="es"` citation: "Ch. 9 (current and resistance), 10 (DC circuits, Kirchhoff's rules, RC circuits), 14 (inductance), 15 (AC circuits)", "Spanish edition", "Spanish version", "Spanish". Nothing cites these yet, but the first ES lesson that does will show them. Move the chapter map to `comment` (or translate it: «Cap. 9 (corriente y resistencia), 10 (circuitos de CC…)…»), and drop the "Spanish …" editions, which `lang: es` already says. |
| S1 | Suggestion | References | `content/bibliography.yaml`: `fender-tm-twin-reverb` ("type PR 5184"), `energizer-alkaline-ais` ("document 0318-Alk"), `kuphaldt-liec` ("vols. I–VI"), `tek-xyz` ("primer"), `fluke-abc-safety` ("application note") | These render as sentences that start lower-case ("… Owner's Manual*. type PR 5184."). Capitalise them in the YAML ("Type PR 5184", "Document 0318-Alk", "Vols. I–VI", "Primer", "Application note"). |
| S2 | Suggestion | Code | `tools/build-content.mjs` `loadBibliography()` | `section: es` without `lang: es` (or `lang: es` outside §6) passes, and the entry would render with `lang="en"`. Add a check that `section === 'es'` if and only if `lang === 'es'`. |
| S3 | Suggestion | Code | `src/app/i18n/ui.ts` `lesson.link`; `lesson-sources.ts` `shortUrl()` fallback | The build only accepts `https?://\S+` URLs, which `new URL()` always parses, so the "link"/"enlace" fallback is unreachable. Keep it as a guard or drop it; either way, note it. |
| S4 | Suggestion | Content parity | `content/es/00-fundamentals/03-voltage-divider.md:12` (yuasa note) | «11,8 V o menos en reposo es descargada» reads awkwardly. Write «con 11,8 V o menos en reposo está descargada». |
| S5 | Suggestion | References | `docs/BIBLIOGRAPHY.md` §2 `ti-slay054` ("00-03 cross-link"), `content/bibliography.yaml` same entry | 00-03 introduces thermistors but does not cite this note. Cite it in 00-03 EN and ES as further reading, or drop "00-03 cross-link" from the Modules column. |
| S6 | Suggestion | Docs | `README.md` bibliography example; `content/bibliography.yaml` header ("all values are double-quoted strings") | The README example uses unquoted values while the YAML file's header asks for double quotes. Both parse; quote the README example, or soften the header to "quote any value containing `:` or `#`". |
| S7 | Suggestion | Code (hygiene) | `.claude/skills/course-writing/SKILL.md:160` (inline example), `ARCHITECTURE.md:483` (§6) | Lines overrun the 80-column wrap of the rest of the file. Re-wrap them. |

### Fixed during verification

- `ARCHITECTURE.md` §3: line counts updated to the working tree: `core/`
  538 → 570, `i18n/ui.ts` 349 → 361, `lesson/` 216 → 351 (the new
  `lesson-sources.ts`), `pages/` 1046 → 1051.
- `ARCHITECTURE.md` §4.8: "Per-lesson chunk" 6.9–11.4 kB / 2.3–3.9 kB →
  7.8–13.8 kB / 2.7–4.8 kB, from this build (all eight lesson chunks are in
  the default output), and the date note says when that row changed. The
  `main.js`, `styles.css` and instrument rows still hold.
- `docs/ROADMAP.md` A5 row: "(Boylestad, Floyd, Malvino, Sedra & Smith,
  Franco have one)" was wrong for the YAML: only Floyd, Sedra & Smith and
  Franco have an `es:` alternate, while Boylestad and Malvino are
  Spanish-only §6 entries. Reworded to say so.
- `tools/build-content.mjs:164`: the JSDoc said the returned entries drop
  only `modules`; they drop `comment` too. Comment fixed (no code change;
  `node --check` passes).

### Ready to merge: no

m-1 to m-3 are open, and all three are data or formatting fixes in
`content/bibliography.yaml` (m-1, m-3) plus a small, documented
per-entry style switch in `lesson-sources.ts` (m-2). Route m-1 and m-3 to
the content/references owner and m-2 to the code owner, then re-verify.
S1–S7 do not block the merge.

## Verification: Kirchhoff lesson and plain-writing rewrite (2026-10-02)

This is an independent check of branch `content/kirchhoff-plain-writing`. It
is an uncommitted working tree compared with `main` (`3daedce`), and I
included the untracked files. I re-ran every check myself and did not take
the agents' reports on trust.

**Ready to merge: yes** (third pass, below). n-1 is resolved, and I
re-verified it. No Blocker, Major or Minor finding is open in this change's
scope. S8 is out of scope and does not block the merge.

Second pass: no. The first pass found six Minor findings (m-1 to m-6) and
eight Suggestions (S1 to S8). The fix round resolved all six Minor findings
and S1 to S7, and I re-verified each one in the working tree, applying two
trivial fixes as I went. That left one new Minor finding (n-1): the skill's
own rule says every device figure needs a BIBLIOGRAPHY entry, and three
figures in 01 and 03 had none.

### Third pass: n-1 (2026-10-02)

| Check (third pass) | Result |
|---|---|
| n-1, resistor ratings | **Resolved.** There are two new `docs/BIBLIOGRAPHY.md` §4 entries, each with `00-01 (…)` in its Modules column and listed in the module 00 map row. I extracted the text from both PDFs. `yageo-cfr` is YAGEO's "Product specification – April 3, 2024 V.3": "-25 = 1/4W", and the power-rating row "at 70 °C" gives CFR-25 as 1/4 W. That supports kit through-hole resistors being "usually 1/4 W". `yageo-rc-l` is "Product specification – November 14, 2025 V.14": RC0603 at "1/10 W" and a "1/5 W" high-power option. That supports small surface-mount parts being "often 1/10 W". The entries' titles, versions, dates and URLs match the documents. |
| n-1, Wi-Fi board | **Resolved.** EN 03:148 now reads "run a small board, such as a Wi-Fi board. Say it takes 100 mA. It cannot work." ES 03:157-158 reads «…como una placa wifi. Supón que consume 100 mA. No puede funcionar.» The 100 mA is now plainly a supposition and needs no source. The reasoning that follows (about 10 Ω resistors, several watts) is unchanged and still holds. |
| EN/ES parity, 03 | Same callouts (key, warning), 6 headings, the same `::widget` line, and identical number multisets (ES decimal commas converted). |
| `pnpm build` (inside `flock`, private copy) | Pass. 35 routes, no warnings. |
| `tools/axe-check.mjs` on the private copy | **0 violations**: 35 routes × 4 theme states = 140 pages, on the final tree after my re-wrap. |
| Repo hygiene | `git diff --check` is clean, the files are LF, and no lesson line exceeds 80 columns outside tables, front matter and widget lines. |

**Fixed during verification (third pass):** `content/es/00-fundamentals/03-voltage-divider.md:156-164`.
The new ES sentence left line 158 at 82 columns, so I re-wrapped that
paragraph to 80 columns. This is a whitespace change only. The words and the
rendered output are unchanged, and I rebuilt and re-ran axe afterwards.

#### Ready to merge: yes (third pass)

m-1 to m-6, n-1 and S1 to S7 are resolved, and I verified each one myself. No
Blocker, Major or Minor finding is open in this change's scope. S8 (the
`ohm-law` 48 V slider maximum, and «esquemático» in
`content/es/11-pcb/_module.md`) is outside the change and does not block the
merge.

The first-pass verdict was also "no". Build, axe, the behaviour test, layout,
maths, parity, slugs, navigation and the safety policy all passed. The
maintainer's actual request was mostly met: impedance defined plainly at
first use, the AI tells gone, the examples concrete and almost all true. Six
Minor findings were open. Four were terms or claims a beginner would trip on:
Σ on the new nameplate, "protected cell", "cell", and "most chargers". The
other two were a sourcing rule in the skill that could not be followed yet,
and stale bundle figures in ARCHITECTURE.

### Second pass: re-verification of the fixes (2026-10-02)

What the fix round changed (content agent: lessons 01–04 in EN and ES, and
`glossary.md`; docs agent: `SKILL.md`, `docs/BIBLIOGRAPHY.md`, `docs/ROADMAP.md`
§1, `ARCHITECTURE.md` §4.3/§4.8). No file under `src/` changed: every source
file's modification time predates the first pass.

| Check (second pass) | Result |
|---|---|
| `pnpm build --verbose` (inside `flock`, copied to `/tmp/verify-dist` inside the same lock), after my own fix (a) | Pass. 35 routes. `main` 314.31 kB / 88.03 kB transfer. Lesson chunks 6.90–11.42 kB raw / 2.31–3.87 kB. Instruments: `ohm-law` 5.30, `resistor-network` 6.17, `divider` 6.45, `kirchhoff` 8.51 kB (1.82–2.92 kB). No warnings. |
| `tools/axe-check.mjs` on the private copy | **0 violations**: 35 routes × 4 theme states = 140 pages, on both second-pass builds (before and after my fix (a)). |
| Behaviour test, keyboard only, EN and ES (same script as the first pass, on the new build) | Same results as the first pass. Defaults VA 5 V, I3 1 mA. V2 = 3 gives I3 -1 mA "from A to V2" / «de A hacia V2», Power V2 -3 mW "absorbing (being charged)", KCL 0 A (in 5 mA = out 5 mA). V2 = 4.5 / 4,5 gives I3 0 A "no current" / «sin corriente». The slider works by arrow key. No page errors. |
| Layout 375/900/1280 px, lessons 01–04 EN/ES, module pages, home pages | No horizontal scroll and no element outside the viewport on any of the 36 page/width pairs. The only "clipped" element is the intended sr-only `.panel__spoken`. |
| Maths of touched numbers | The fixes added no numbers. The only number-bearing edits are the Uno note in 03 (5 V and 3.3 V, both true; the 10 kΩ limit does not depend on supply) and my fix (a), which keeps 11 V, so 11 × 2.7/12.7 = 2.34 V and the 11–14.4 V bench range still hold. Number multisets match between EN and ES in all four lessons (ES decimal commas converted). |
| EN/ES parity | Same callouts and tones, heading counts (5/6/6/8) and `::widget` lines (byte-identical between languages, and to `main` for 01–03). Slugs unchanged. No decimal points in ES prose, no em dashes anywhere. |
| Glossary consistency | New rows `cell` / «pila (también celda)» (00-01), `protected cell` / «celda protegida» (00-04) and `Σ (sigma)` (00-04) match the lesson wording word for word. The LED row says "many chargers". The Spanish term decisions gain the «pila»/«celda» rule, which 01 ES («Una **pila** AA (una sola unidad de batería, también llamada **celda**)») and 04 ES follow. No row mentions lead-acid any more. |
| New BIBLIOGRAPHY entries (7) | All exist and support the cited figures. `yuasa-powersports-manual`: text extracted from the PDF has "12.6 volts … or higher" (fully charged), "< 11.80v" at 0 %, "fully discharged when the voltage reaches 10.5 volts" (capacity test), "between 13.0 and 14.5 volts" (working charging system), "between 14.0 and 14.8 volts" (AGM), "Reaches 14.4 volt peak" (its charger). `bu-403`: "2.30V to 2.45V per cell", float "2.25V to 2.27V/cell", "2.10V … about 90 percent", updated 8 Dec 2023. `kingbright-wp7113id`: Spec DSAF0012 Rev V.14A, high-efficiency red, V_F 1.9 V typ. / 2.3 V max. at I_F = 10 mA. `fluke-11x-manual`: DC volts input impedance > 10 MΩ, < 100 pF. `fender-tm-twin-reverb`: Input 1 1 MΩ, Input 2 136 kΩ. `energizer-alkaline-ais`: "not designed for recharging … leakage or, in some cases, high pressure rupture". `usb-if-usb2` §7.2.1: a bus-powered hub's controller and downstream ports are fed from V_BUS on its upstream port. The Yuasa manual is for powersports batteries; it is cited for 12 V lead-acid chemistry, which a car battery shares, and BU-403 backs the same figures, so this is acceptable. |
| SKILL.md | §4 now has the interim rule (source each device figure in BIBLIOGRAPHY by lesson id, list new entries in the PR body, move them to `references:` when A5 lands, and "a figure with no entry is a review finding"). §7 and the §8 checklist point to it. The humanizer attribution now separates its voice "calibration" from §2's "calibrate, do not over-correct". |
| ROADMAP / ARCHITECTURE | ROADMAP §1 records the exception: 00-04 shipped before A5/A7 at the maintainer's request, with the BIBLIOGRAPHY interim rule as the bridge. ARCHITECTURE §4.3 ("5.3–8.5 kB") and §4.8 (314/88 kB; lessons 6.9–11.4 kB / 2.3–3.9 kB; instruments 5.3–8.5 kB / 1.8–2.9 kB; dated 2026-10-02) match this build when rounded. |
| Remaining tells | The three S5 sentences are gone ("This lesson explains…", "Thinking in conductance…", "…nothing in the circuit would look broken"). There are no hits for exactly/entire/instantly/crucial/worth/simply in the EN lessons, and none for "lead-acid", "most chargers" or "(lesson 01)" in any lesson. |
| Repo hygiene | `git diff --check` is clean, every changed and new file is LF, and the untracked files are only the skill, the two 04 lessons and the widget folder. The lessons now keep to the 80-column wrap (S7). |

#### Resolution

| # | Severity | Status | Evidence |
|---|---|---|---|
| m-1 | Minor | **Resolved** | EN 04:82-83 "The formula at the top of the instrument, `ΣI = 0, ΣV = 0`, is both laws in short: Σ (the Greek letter sigma) means "add up all the", each with its sign." ES 04 the same («la suma de todas las», cada una con su signo). Glossary row added. |
| m-2 | Minor | **Resolved** | EN 04:133-135 "Use only a protected cell: one with a small built-in circuit that cuts it off if it is overcharged, run flat or has its + and − terminals joined directly." ES matches («celda protegida: una con un pequeño circuito interno…»). It is still inside the `:::safety` callout and still in line with §3.1. Glossary row added. |
| m-3 | Minor | **Resolved** | EN 01:30 "An AA **cell** (a single battery unit) gives 1.5 V". ES 01 defines «pila» and says it is also called «celda», which 04 ES then uses. Glossary row and ES term rule added. |
| m-4 | Minor | **Resolved** | EN 01:25 "many chargers", ES 01 «muchos cargadores», glossary LED row likewise. |
| m-5 | Minor | **Resolved**, but see n-1 | The skill's interim rule exists and is followable. The 14/14.4 V, 12.6 V, about 11 V, 1 MΩ, 10 MΩ, about 2 V, 5 V and alkaline figures are now sourced, and ROADMAP §1 records the A5/A7 exception. |
| m-6 | Minor | **Resolved** | ARCHITECTURE §4.3/§4.8 match this build (see the table). |
| S1 | Suggestion | **Resolved** | "(lesson 01)" / «(lección 01)» removed from 04's electron-drift sentence. |
| S2 | Suggestion | **Resolved** | EN 01:23 "Current flowing through a part is what makes it do something." ES «La corriente que atraviesa una pieza es lo que la hace funcionar.» |
| S3 | Suggestion | **Resolved** | "lead-acid" / «plomo-ácido» removed from 03 and 04 ("a car's 12 V battery", "typical figures for a 12 V car battery"). |
| S4 | Suggestion | **Resolved** | EN 03:127-128 "The Uno runs this chip at 5 V, so its input reads up to 5 V. The 10 kΩ limit is the same when the chip runs at 3.3 V." ES the same. True: the datasheet's 10 kΩ figure does not depend on the supply. |
| S5 | Suggestion | **Resolved** | All three sentences cut or rewritten (01 opening now "One equation links them with a third quantity, resistance."). |
| S6 | Suggestion | **Resolved** | SKILL.md Sources reworded, as above. |
| S7 | Suggestion | **Resolved** | No lesson line over 80 columns outside tables, front matter and widget lines. I rewrapped ROADMAP:14 myself (below). |
| S8 | Suggestion | Open (out of scope, does not block) | Unchanged: the `ohm-law` slider maximum of 48 V, and «esquemático» in `content/es/11-pcb/_module.md`. |
| n-1 | Minor | **Resolved in the third pass** (raised in the second) | See below and "Third pass". |

#### New finding

| # | Severity | Area | Location | Recommendation |
|---|---|---|---|---|
| n-1 | Minor | References | `content/en/00-fundamentals/01-ohms-law.md:97-99` (and ES 01:105-107): kit resistors "usually 1/4 W", surface-mount "often 1/10 W"; `content/en/00-fundamentals/03-voltage-divider.md:148` (ES 03:157-158): "a Wi-Fi board, that takes 100 mA"; `docs/BIBLIOGRAPHY.md:13-18` | SKILL.md §4 now says "every quantitative claim about a real device … needs an entry … A figure with no entry is a review finding", and the BIBLIOGRAPHY's interim-rule paragraph says the 00-01 to 00-04 entries were added and checked. These three device figures have no entry. Add two resistor datasheets under §4, for example Yageo's CFR carbon-film series (through-hole, 1/4 W) and RC_L chip series (0603 at 1/10 W, at 70 °C), each with `00-01 (…)` in the Modules column and in the module map. For the Wi-Fi board, either cite a module datasheet that supports about 100 mA (for example Espressif's), or make the number plainly a supposition ("say it takes 100 mA" / «supón que consume 100 mA»), which needs no source. |

#### Fixed during verification (second pass)

- **(a) "about 11 V when nearly flat"**, `content/en/00-fundamentals/03-voltage-divider.md:110-112`
  and `content/es/00-fundamentals/03-voltage-divider.md:116-118`. On its own
  this was not true: Yuasa gives under 11.8 V at rest for a 0 % battery and
  10.5 V as fully discharged under a test load, so about 11 V is a reading
  under load. EN now reads "It reads about 11 V when it is nearly flat and
  powering a load, and up to about 14.4 V while the engine charges it
  (typical figures)". ES reads «Marca unos 11 V cuando está casi descargada y
  alimentando una carga, y hasta unos 14,4 V…». "Load" / «carga» is
  defined earlier in the same lesson. The 11 V arithmetic (2.34 V) and the
  11–14.4 V bench-supply range are unchanged. I rebuilt and re-ran axe after
  this edit.
- **(b) ARCHITECTURE lesson-chunk range**: I checked it against the final
  build (6.90–11.42 kB raw, 2.31–3.87 kB transfer). The docs agent's
  "6.9–11.4 kB" and "2.3–3.9 kB" already match when rounded, so no edit was
  needed.
- `docs/ROADMAP.md:14`: rewrapped the over-long line left over from S7. This
  is a whitespace change only.

#### Ready to merge: no (second pass)

m-1 to m-6 and S1 to S7 are resolved, and I verified each one in the working
tree. n-1 is open. It is a small References fix: two resistor datasheet
entries and either a source or a "say it takes" rewording for the Wi-Fi board,
which goes to the docs agent (plus the content agent if the wording changes).
S8 is out of scope and does not block the merge.

### What changed

- **New project skill** `.claude/skills/course-writing/SKILL.md` (voice, ten
  AI tells, first-use definitions, real examples, structure, Spanish rules,
  course invariants, self-check, sources) and `glossary.md` (every module 00
  term with its status and its EN/ES definition). `CLAUDE.md` gains a
  "Writing lessons" section that points to both.
- **New instrument** `kirchhoff`. It has two sources, three resistors and
  node A, and shows KCL at A, KVL around both loops, source power with
  delivering/absorbing status, and direction arrows. It is made of
  `kirchhoff.ts`, the pure `kirchhoff-math.ts` and `kirchhoff-math.spec.ts`.
  It adds a new `schCurrent` arrow symbol and fixes a resistor lead gap
  (the horizontal body is now 30 units, so lead and body meet) in
  `schematic.ts`. It also adds a registry entry, 16 new EN/ES `widget` keys,
  and 12 ES wording fixes in `ui.ts` (agregar, sitios, archivos, esquemas,
  «Agregar resistor», «en preparación»…).
- **Rewrites** of lessons 01–03 and `_module.md` for module 00, in EN and ES.
- **New lesson** `content/{en,es}/00-fundamentals/04-kirchhoff.md`.
- **ROADMAP**: the module 00 status and every count (4 of 7, 65/62 to write,
  totals still 69/66).

### Checks run

| Check | Result |
|---|---|
| `pnpm build` (Node v22.23.2, inside `flock`, copied to `/tmp/verify-dist` inside the same lock) | Pass. **35 routes** prerendered (33 + 04 in two languages). `main` 314.31 kB raw / 88.02 kB transfer. `kirchhoff` chunk 8.51 kB. No warnings. |
| `tools/axe-check.mjs` on the private copy | **0 violations**: 35 routes × 4 theme states = 140 pages (light 0, system-dark 0, dark 0, light-forced 0). |
| Instrument maths | `kirchhoff-math.spec.ts` run through a throwaway node harness: **10/10 pass**. Independent check: I solved the same network by mesh analysis (2×2 Cramer) for 20,000 random cases (0–24 V, 10 Ω–100 kΩ). The worst relative error was 1.6e-12, and KCL and both KVL sums came out exactly 0 every time. Closed form VA = (V1/R1 + V2/R3)/(1/R1 + 1/R2 + 1/R3) is correct. P1 = V1·I1 and P2 = V2·I3 are correct for the stated sign convention. |
| Behaviour test, keyboard only (Playwright, 1280 px), EN and ES | Pass. Defaults: VA 5 V; I1 4 mA from V1 to A; I2 5 mA from A to ground; I3 1 mA from V2 to A; P1 36 mW and P2 6 mW, both delivering; KCL 0 A "in 5 mA = out 5 mA"; KVL "9 V - 4 V - 5 V" = 0 V and "6 V - 1 V - 5 V" = 0 V. I tabbed to the V2 box (9 Tabs), typed `3` and pressed Enter. VA 4 V; **I3 -1 mA "from A to V2"**; **Power V2 -3 mW "absorbing (being charged)"**, warn tone; **KCL 0 A**, in 5 mA = out 5 mA; right loop "3 V + 1 V - 4 V" = 0 V. The I3 arrow flips (`rotate(0)`) and turns hot, and V2 is highlighted. With V2 = `4.5` (ES `4,5`): **I3 0 A "no current"**, its arrowhead is dropped, Power V2 0 W "neither (no power)". The V2 slider moves by arrow key (4.5 → 4.56 V), its focus ring is a solid 3 px outline, and KCL stays 0 A. The drawing's `aria-label` summary updates with each change. There were no page or console errors. ES gives the same values with decimal commas («de A hacia V2», «absorbiendo (se está cargando)», «LCK en A», «LVK lazo derecho»). |
| Layout 375/900/1280 px: lessons 01–04, EN/ES, module pages, home pages | No horizontal scroll on any of the 36 page/width pairs, and no element outside the viewport. The only "clipped" element is the intended sr-only `.panel__spoken`. Screenshots checked: at 375 px the kirchhoff panel stacks drawing → controls → sign-convention note → readouts two per row, and nothing overlaps. At 900 and 1280 px the readouts sit two per row under the screen. Long labels ("KVL LEFT LOOP: V1 - I1·R1 - I2·R2", «LVK LAZO IZQUIERDO…») wrap inside their cells. The resistor lead-gap fix renders correctly in `ohm-law` and `resistor-network`. The divider uses vertical resistors and is unchanged. |
| Lesson maths (every number recomputed, then compared with the widget's displayed precision) | All correct. 01: 9/470 = 19.1 mA; 3.0/220 = 13.6 mA; 40.9 mW; 22/220 = 100 mA, 2.2 W ≈ 8.8× 1/4 W. 02: 5.7 kΩ, 1.58 mA (screenshot: 1.58 mA); 1k ∥ 4.7k = 825 Ω; 10 MΩ across 1 kΩ is 0.01 %, across 1 MΩ is 9.1 %; the 15 kΩ build; the I²/4 vs I²/2 heat split; 10 × 1 kΩ = 100 Ω and 0.01 S. 03: 3 V and 4.48 V loaded; quiescent 4.05 mW and 405 mW (the widget computes V²/(R1+R2), independent of load, so these hold with the load on); Z_out 5 kΩ, 4.5 × 10/15 = 3 V, 5 kΩ halves, 500 kΩ ≈ 1 %; 3.06 V, 2.34 V, 15.5 V; 10k ∥ 2.7k = 2.13 kΩ; 24 V gives 5.1 V; 2.88 V, 3.20 kΩ, 2.18 V, 24.2 %. The 10×/100× key rule is conservative and true: equal resistors 10× below the load give ≤ 5 % error, and 100× gives ≤ 0.5 %. 04: VA 5 V, 4/1/5 mA, both loops; V2 = 3 gives 4 V, −1 mA, −3 mW, "3 V + 1 V - 4 V"; the 4.5 V turning point; LED loop 5 − 2 − 3 = 0. Readout quotes match what the widget shows, character for character, including its ASCII `-`. |
| EN/ES parity | Same headings (5/6/6/8), same callouts and tones (01 key+note, 02 key, 03 key+warning, 04 key+safety+note), byte-identical `::widget` lines, same numbers. ES uses decimal commas throughout (no `d.d` outside widget lines), «…» quotes, tú, agregar/computadora/auto, «en el LED caen», «tierra», «lazo» (with «malla» named once in 04), «LVK»/«LCK» explained in 04. ES 04 has two term sentences EN does not need (malla, ley de voltajes); the skill requires them. UI labels quoted in prose (Solve for/«Calcular», Arrangement/«Conexión», Parallel/«Paralelo», Load/«Carga», None/«Ninguna», «Desperdiciado en el divisor», Error, KCL at A/«LCK en A», V2 box) all exist in `ui.ts`. |
| Published ids, slugs, widget lines | Slugs of 01–03 and `_module.md` are unchanged in both languages (`ohms-law`/`ley-de-ohm`, `series-and-parallel`/`serie-y-paralelo`, `voltage-divider`/`divisor-de-tension`, `fundamentals`/`fundamentos`). Every 01–03 `::widget` line is byte-identical to `main`. |
| Navigation and language switch | Prev/next is 01 → 02 → 03 → 04 in both languages. 03 "Next" → Kirchhoff's Laws / Las leyes de Kirchhoff; 04 has only "Previous" (05 is unpublished). The 04 switcher goes to `/es/fundamentos/leyes-de-kirchhoff` and back to `/en/fundamentals/kirchhoff`. hreflang en/es/x-default is correct. Both module pages list 00.1–00.4. |
| §3.1 safety policy | Pass. 04 carries `:::safety` for batteries (alkaline charging, loose cells in parallel, mixing cells, NiMH charger, Li-ion only with a ready-made charger and a protected cell), and it is the same in EN and ES. The car battery appears only as a real-world example. 03 tells the reader to use a bench supply at 11–14.4 V, "not a car battery", and 04 says "Try the reversal in the instrument, not with real batteries". Every suggested build stays ≤ 24 V. The instrument clamps presets and controls to 0–24 V. No mains appliance is used as an example. |
| CLAUDE.md Angular rules (new widget, symbol) | Pass. `input()`, `linkedSignal()`, `computed()`, `model()` via `[(value)]`, native `@for`, inline template, `inject()`. No `standalone`, OnPush, `ngClass`/`ngStyle`, `@HostBinding`, `any` or `mutate`. The arithmetic is in a pure function with a spec (ROADMAP §3 step 4). Widget CSS reads only `--pix-*` tokens. The new symbol uses even 2-unit stair steps and `class="fill"`. `unbroken()` really inserts U+00A0 (checked byte-wise). |
| First-use definitions (01 → 04, EN and ES, read in order) | Impedance is now defined plainly at first use (03 §"Output impedance", EN and ES), along with DC/continua, Z_out and input impedance. Before that point, 03 says "impedance" nowhere. Every `glossary.md` row marked "defined in 00-0N" is defined in that lesson, and the "not used yet" rows are really unused (pull-up, signal, short, network, polarity, PCB). Gaps found: m-1, m-2, m-3, S3. |
| AI tells (SKILL.md §2) | No em dashes in any of the ten files. No inflated vocabulary, no "not X, but Y" reversals, no bolded slogans (bold is only on defined terms and list lead-ins). Average sentence length is 14.6–17.9 words in every file (target < 20). The few sentences over 30 words are definitions with parentheses. Remaining mild cases are in S5. The growth (01 +41 %, 02 +30 %, 03 +57 % in EN; 04 is 1,443 words) comes from first-use definitions and examples, not padding. The instrument walkthroughs are kept to what the reader must type and what to look for. |
| Real examples, fact checks | True: the ATmega328P datasheet's "output impedance of approximately 10 kΩ or less" (§ADC, BIBLIOGRAPHY `microchip-atmega328p`); a resting 12 V lead-acid battery at about 12.6 V and alternator charging at about 13.7–14.7 V (14 / 14.4 V as "typical"); a typical 10 MΩ DMM input; guitar amp inputs of about 1 MΩ (Fender's high input 1 MΩ); a red LED at about 2 V; USB power meters reading a shunt; a bus-powered USB hub as KCL; a TV remote's two AA cells in series; headlights in parallel; a car USB charger using a regulator; the alkaline-charging hazard (gas, then leaking caustic KOH or rupture; manufacturers warn against charging and against mixing old and new cells). One overclaim: m-4. |
| The skill itself | Concrete and checkable: ten numbered tells with bad/good pairs, a term-status method, numeric targets, and a self-check list. Its Spanish rules agree with the lessons and `ui.ts` (lazo, LVK/LCK, tierra, resistor vs resistencia: the part is «resistor» everywhere, including «Agregar resistor»). Sources exist and say what is claimed: WP:AISIGNS (negative parallelisms, rule of three, em dashes, boldface, AI vocabulary, section summaries), blader/humanizer ("staging instead of stating", rhythm, read-aloud check), the Federal Plain Language Guidelines 2011 (average 15–20 words, one idea per sentence), digital.gov (active voice, "you"), the Google style guide (define jargon at first use), and Guía SAIJ (sujeto + verbo + complementos, voz activa). Issues: m-5, S6. |
| Docs consistency | README is still accurate. ROADMAP: the module 00 table, counts and §5 totals are correct (4 + 65 = 69, 4 + 62 = 66), and I fixed the A1 symbol list (below). ARCHITECTURE: I fixed the route count, directory map, line counts and word count (below). Bundle figures remain stale: m-6. DESIGN-PIXEL-ART has no widget or symbol list that needs `kirchhoff`, and the new widget follows its "Adopting the skin" checklist. |
| Repo hygiene | `git diff --check` is clean. All changed and new text files are LF. There are no stray scratch lessons or files: the untracked files are exactly the skill folder, the two 04 lessons and the widget folder. `package.json` and the lockfile are unchanged. Some reflowed Markdown lines exceed the usual wrap (S7). |

### Findings

| # | Severity | Area | Location | Recommendation |
|---|---|---|---|---|
| m-1 | Minor | Pedagogy | `src/app/widgets/kirchhoff/kirchhoff.ts:267` (nameplate `ΣI = 0, ΣV = 0`); `content/en/00-fundamentals/04-kirchhoff.md` §"The current law"…`:::key`; ES the same | The nameplate shows Σ, which no lesson defines. This is the same situation as the `∥`/`R2\|\|RL` notation REVIEW m-2 required 03 to explain. In EN and ES 04, add one sentence after the `:::key` callout. EN: "The instrument's nameplate writes the two laws as `ΣI = 0, ΣV = 0`: Σ (the Greek letter sigma) means "add up all the"." ES: «La placa del instrumento escribe las dos leyes como `ΣI = 0, ΣV = 0`: Σ (la letra griega sigma) significa «la suma de todas las».» Then add a `glossary.md` row. |
| m-2 | Minor | Pedagogy / Safety | `content/en/00-fundamentals/04-kirchhoff.md:129-130`, `content/es/00-fundamentals/04-kirchhoff.md:139-142` | The safety callout tells the reader what to use ("a ready-made charger board with a protected cell" / «una celda protegida») but never says what a protected cell is, so the reader cannot follow it. Define it in the same sentence. EN: "a protected cell (one with a small built-in circuit that cuts it off if it is overcharged, run flat or shorted)". ES to match. Then add a `glossary.md` row. |
| m-3 | Minor | Pedagogy / Content parity | `content/en/00-fundamentals/01-ohms-law.md:30` (first "AA cell"), `02-series-and-parallel.md:29`; `content/es/00-fundamentals/04-kirchhoff.md:139-141` («celdas», «celda») | EN uses "cell" from 01 on, and 04's safety callout depends on it ("loose cells", "a fresher cell beside it"), but no lesson says that a cell is one single battery unit. ES uses «pila» everywhere until 04 switches to «celda» for Li-ion without explaining it. EN 01: "An AA cell (a single battery unit) gives 1.5 V". ES 04: introduce «celda» once («las celdas, es decir, las pilas, de litio-ion…») or keep «pila». Record both in `glossary.md`. |
| m-4 | Minor | Technical accuracy | `content/en/00-fundamentals/01-ohms-law.md:25` "like the power light on most chargers"; `content/es/00-fundamentals/01-ohms-law.md:26-27` «casi cualquier cargador» | This overstates the facts. Most phone chargers, such as the common USB wall adapters, have no power light. The example itself (an LED as a power light) is real, so this is Minor, not Major. Write "many chargers" / «muchos cargadores», or use a specific true case such as "the power light on a laptop charger or a USB hub". |
| m-5 | Minor | References / Plan | `.claude/skills/course-writing/SKILL.md` §4 ("Quantitative claims also need a source in `references:`") and §7; `docs/ROADMAP.md` §1 (A5/A7 gate "00 finish (04–07)") | No author can follow the skill's sourcing rule today: A5 is not built, `content/bibliography.yaml` does not exist, and `build-content.mjs` knows nothing of `references:`. So 03 and 04 now carry new quantitative figures with no traceable source: about 14 V/14.4 V charging, 12.6 V resting, 11 V flat, about 1 MΩ amp input. ROADMAP also gates 00-04 on A5/A7, and 04 shipped ahead of that gate without a recorded exception. Do three things. (1) In SKILL.md §4 and §8, say: "until A5 lands, add each figure's source to `docs/BIBLIOGRAPHY.md` (module map row) and list it in the PR body". (2) Add verified BIBLIOGRAPHY entries for the lead-acid/alternator voltages and the guitar-amp input impedance (the ATmega328P entry already exists). (3) Add one line to ROADMAP §1 or §5: "04 shipped before A5/A7 at the maintainer's request; its `references:` are owed when A5 lands". |
| m-6 | Minor | Docs | `ARCHITECTURE.md` §4.3 ("lazy chunk of 5–6.5 kB") and §4.8 table ("312 kB / 87 kB", "Per-lesson chunk 5.5–7 kB", "Per-instrument chunk 5–6.5 kB", dated 2026-10-01) | This build gives `main` 314.31 kB / 88.02 kB, lesson chunks 6.95–11.30 kB raw (2.32–3.85 kB transfer), and the `kirchhoff` chunk 8.51 kB / 2.92 kB, so both ranges are out of date. Update them from a `pnpm build --verbose` run, which lists every chunk, and re-date the line. I did not do this myself because the default output hides the `ohm-law` chunk. |
| S1 | Suggestion | Pedagogy | `content/en/00-fundamentals/04-kirchhoff.md:38-39`, ES `:42-43` | "electrons, which drift the other way (lesson 01)": lesson 01 covers their slow drift, not their direction. Make it "(lesson 01 showed how slowly they drift)", or drop the pointer. |
| S2 | Suggestion | Technical accuracy | `content/en/00-fundamentals/01-ohms-law.md:23`, ES `:24` | "Current is what does the work in a circuit" sits uneasily with the lesson's own "what gets used up is energy". Consider "Current flowing through a part is what makes it do something: it warms a wire…". |
| S3 | Suggestion | Pedagogy | `03-voltage-divider.md:110`, `04-kirchhoff.md:120` (EN and ES) | "lead-acid" / «plomo-ácido» is used without a gloss. Add "(the usual rechargeable car battery)" at first use, or drop the word, since the argument does not need it. |
| S4 | Suggestion | Technical accuracy | `content/en/00-fundamentals/03-voltage-divider.md:8-9, 124-125`, ES `:8-10, 133-134` | The opening microcontroller reads 0–3.3 V. The ADC requirement then cites the ATmega328P "on an Arduino Uno", whose ADC reads 0–5 V at the Uno's 5 V supply. Nothing stated is false, but an Uno owner may infer a 3.3 V range. Add "(at 3.3 V; an Uno runs it at 5 V)", or name a 3.3 V board. |
| S5 | Suggestion | Pedagogy (style) | `01-ohms-law.md:9-11` "This lesson explains both, adds resistance, and shows the equation…"; `02-series-and-parallel.md:89-90` "Thinking in conductance makes parallel sums easy."; `03-voltage-divider.md:172-173` "…and nothing in the circuit would look broken." (and ES counterparts) | These are the last mild tells: an announcement, a summary closer, and a punchline closer (SKILL.md §1, §2.7, §2.9). Each one is tolerable alone. Cut or merge them if the content agent touches these paragraphs again. |
| S6 | Suggestion | References | `.claude/skills/course-writing/SKILL.md:253-254` | blader/humanizer's "calibration" means matching a sample of the user's own voice, not "do not over-correct", which is how §2 uses the word. Reword it as "(staging instead of stating, rhythm by rule, the read-aloud check)", and keep the calibration idea as the skill's own. |
| S7 | Suggestion | Code (hygiene) | `content/en/00-fundamentals/02-series-and-parallel.md:52`, `03-voltage-divider.md:125`; `content/es/00-fundamentals/02-series-and-parallel.md:54`, `03-voltage-divider.md:108,122,134`; `docs/ROADMAP.md:14` | Reflowed lines overrun the 80-column wrap the rest of the files use. This is cosmetic only: re-wrap them. |
| S8 | Suggestion | Plan (out of scope) | `src/app/widgets/ohm-law/ohm-law.ts` (Voltage slider max 48 V); `content/es/11-pcb/_module.md:3` («Del esquemático a la PCB») | These predate the change. The `ohm-law` slider goes above the §3.1 24 V ceiling. It is a simulation, but the new `kirchhoff` widget clamps to 24 V for this reason. The module 11 title uses «esquemático» where the skill and 00-01 use «esquema». Align both in a later change. |

### Fixed during verification

- `ARCHITECTURE.md` §3: added `04-kirchhoff.md` to the directory map. Updated
  the line counts to the working tree: `i18n/ui.ts` 293 → 349,
  `lesson/` 215 → 216, `schematic/` 327 → 374, `widgets/` 686 → "1215 lines,
  plus a 107-line spec". Prose went from "~5,600" to "~11,200" words, using
  the same method that gives 5,617 on `main`: body words of every `.md`, EN +
  ES, excluding front matter and widget lines.
- `ARCHITECTURE.md` §5.2: "33 prerendered routes" → "35" (from this build).
- `docs/ROADMAP.md` A1 row: the "today" symbol list now includes
  "current arrow" (`schCurrent`).

These edits only touch docs. The build output is unaffected.

### Ready to merge: no

m-1 to m-6 are open. Each one is small: four are one-sentence prose or
glossary edits in EN and ES (content agent), one is a SKILL.md, BIBLIOGRAPHY
and ROADMAP note (docs agent), and one is a refresh of the bundle figures
(docs agent). S1–S8 do not block the merge.

## Verification: divider loaded equation (2026-10-01)

This is an independent check of branch `divider-loaded-equation`, an
uncommitted working tree compared with `main` (`e9a8a37`). I re-ran every
check myself and did not take the agents' reports on trust.

**Ready to merge: yes** (after the second pass, below). The first pass found
two Minor issues: a 25 px layout shift of the Load switch at narrow widths
(m-1) and a missing key between the nameplate's `R2||RL` and the prose's
`R₂ ∥ R_load` (m-2). It also made two Suggestions about the workflow docs
(S1, S2). All four were addressed. I re-verified each fix myself, and no
Blocker, Major or Minor finding is open. One new Suggestion (S3) does not
block the merge.

### Second pass: re-verification of the fixes

What the fix round changed:

- **m-1:** `Panel` has a new optional `headingAlt` input. When it is set, the
  h3 gets `.panel__stack` (`display: grid`). The visible form and an
  `aria-hidden`, `visibility: hidden` `.panel__reserve` copy of the other
  form share `grid-area: 1 / 1`. The divider passes the inactive form, so
  the strip is always the size of the larger form.
- **m-2:** lesson 03 EN and ES now say "Read `∥` as "in parallel with": the
  nameplate's `R2||RL` is the instrument's shorthand for R₂ ∥ R_load, not a
  logical OR from C" (ES: «Lee `∥` como «en paralelo con»: el `R2||RL` de la
  placa es la abreviatura del instrumento para R₂ ∥ R_carga, no un OR lógico
  de C»).
- **S1:** `.claude/agents/course-reviewer.md` has a new "Per-change
  verification" mode.
- **S2:** CLAUDE.md steps 3 and 4 now mention the private dist copy inside the
  same `flock`, and throwaway Playwright tests.
- Four more divider screenshots were retaken, six in all.

| Check (second pass) | Result |
|---|---|
| `pnpm build` (inside `flock`, copied to `/tmp/eqv-dist` inside the same lock) | Pass. 33 routes prerendered. `main` 312,388 B. No warnings. |
| `tools/axe-check.mjs`, private copy | **0 violations**, 33 routes × 4 theme states = 132 pages. |
| axe with the **load on** | **0 violations**: EN/ES × 4 theme states × 375/1280 px = 16 pages. The forced-colours emulation result is unchanged and is the same axe artefact that `main` shows (see the first pass). |
| Keyboard only, EN and ES | Pass, same script as the first pass, extended. Tab to R2, type `4.7k`, Enter, Tab to Load, Space ×2. The visible form, the heading name and the drawing name all update. Focus stays on the switch. Readouts: 2.18 V / 2.88 V / -24.2% (ES 2,18 V / 2,88 V / -24,2 %), and back to unloaded. The reserve always holds the *inactive* form and is `visibility: hidden`. The accessibility tree has one heading, named with the active spoken form only. No console errors and no Iosevka request. |
| **Switch stability (m-1)**: my own sweep with the nameplate in view, 80 px below the viewport top, toggled off → on → off | 15 widths (320, 360, 365, 366, 375, 393, 430, 480, 495, 496, 520, 600, 768, 900, 1280 px). Light and dark in EN and ES, plus forced colours and reduced motion in EN: **90 of 90 runs identical**. Switch `top`, strip height and grille left edge are unchanged to 0.01 px, `scrollY` is unchanged, there is no horizontal scroll and the h3 is not clipped. The strip is 62 px at ≤ 495 px and 37/43 px above that. In forced colours it is 64 px at ≤ 496 px and 39/46 px above, because of the extra border. |
| Find-in-page | I enumerated every `window.find()` hit for `R2\|\|RL` (load off) and `R2 / (R1 + R2)` and `Vout = Vin` (load on). None lands in `.panel__reserve`. The hits are the visible nameplate, the sr-only spoken span and the prose code. |
| Prerendered HTML | The visible form is the ideal one. The SSR markup now also contains the loaded form inside `.panel__reserve` (`aria-hidden`, hidden by the inlined component CSS). Only a browser with CSS off would show both forms. That is acceptable. |
| Other instruments vs a fresh `main` build | `ohm-law` and `resistor-network` (series and parallel), EN/ES, 375/1280 px, light/dark: **24/24 head and 24/24 panel screenshots byte-identical**, with the same accessible names. The divider's ideal state now differs from `main` by design: a 62 px strip at 375 px and a grille 12 cells shorter at 1280 px. |
| Diff review, `panel.ts` / `divider.ts` | `input()` and `computed()`, a pure `toParts()` helper, `[class.x]` bindings, native control flow, no `any`, no `standalone`, no explicit OnPush. A plain-string heading without `headingAlt` renders exactly as before. `IDEAL_HEADING` and `LOADED_HEADING` are module constants and do not depend on the language. Zero hits under `src/` for the banned patterns. |
| m-2 prose | EN and ES say the same thing. `∥` is now defined, and `R2\|\|RL` is linked to R₂ ∥ R_load / R_carga, so `RL` ↔ `R_load` is covered too. The C logical-OR misreading is addressed explicitly. The UI strings quoted ("None", «Carga», «Ninguna») match the switch. |
| DESIGN-PIXEL-ART | The "Layout" paragraph matches my measurements: 39 against 27 cells, wraps at ≤ 495 px, ideal alone at ≤ 365 px, 62 px strip in both states, ideal form centred, grille 12 cells shorter. The panel row in the file table and the screenshot note ("six divider shots", "two Edge shots of the other instruments") match `docs/design/`. One wording slip fixed (below). |
| Screenshots | All six divider PNGs show the current UI. In the desktop and phone shots with the load off, the strip has the reserved size. The "with load" shots show the accented loaded form. |
| Workflow docs | CLAUDE.md steps 3–4 and the new course-reviewer "Per-change verification" mode agree on `flock`, the private copy inside the same lock, the `axe-check` command, throwaway Playwright scripts outside the repo, trivial-fixes-only, the dated REVIEW section and the yes/no rule. The full-review build line now uses `flock`. See S3. |
| Repo hygiene | `git diff --check` is clean. All 15 changed files are 644 and the text files are LF. No untracked files. `package.json` and `pnpm-lock.yaml` are unchanged. |

### What changed (first pass)

- **`CLAUDE.md`**: new section "Change workflow (mandatory for every
  requested change)", 9 steps.
- **`src/app/ui/panel.ts`**: `heading` now accepts a `string` or
  `readonly PanelHeadingPart[]` (`{ text, accent? }`). An accent run is drawn
  in inverse video, with a forced-colours rule. The new optional
  `headingLabel` input holds the spoken form. When it is set, an sr-only span
  carries it and the visible runs are `aria-hidden`.
- **`src/app/widgets/divider/divider.ts`**: `heading` and `label` are now
  `computed()` from `loaded()`. Visible text goes from
  `Vout = Vin · R2 / (R1 + R2)` to
  `Vout = Vin · (R2||RL) / (R1 + (R2||RL))`, with both `(R2||RL)` runs
  accented. The spoken form, which serves as both the heading's name and the
  drawing's name, uses the new i18n key `widget.r2ParallelLoad` ("R2 in
  parallel with RL" / "R2 en paralelo con RL").
- **`src/app/i18n/ui.ts`**: that key in EN and ES.
- **Lesson 03 EN and ES** (`content/*/00-fundamentals/03-voltage-divider.md`):
  the prose tells the reader to switch Load on and watch the nameplate
  formula change. The prose formula is introduced as "Written out in full,
  the loaded form on the nameplate is:" / «Escrita entera, la forma con carga
  de la placa es:».
- **`docs/DESIGN-PIXEL-ART.md`**: a new "Nameplate formulas" section, a new
  contrast row, Iosevka slice sizes in bytes, and the two "with load"
  screenshots retaken.

### Checks run (first pass)

| Check | Result |
|---|---|
| `pnpm build` (Node v22.23.2, inside `flock`) | Pass. "Prerendered 33 static routes". `main` 312.39 kB raw / 87.49 kB transfer. No warnings. |
| `tools/axe-check.mjs`, default state, private copy `/tmp/eqv-dist` | **0 violations**: 33 routes × 4 theme states = 132 pages. |
| axe with the **load on** (throwaway Playwright script, Chromium 1243 from `~/.a11y-tools`) | **0 violations**: divider page EN and ES × 4 theme states × 375 and 1280 px = 16 pages, with both accent runs present on every page. |
| Accent colours (computed) | Light `#24221d` on `#f7f4ea`, dark `#0a0d0b` on `#ffb05c`. This is the plate pair swapped, so it has the same 14.44 and 10.80 ratios. Matches the new DESIGN-PIXEL-ART row. |
| Forced colours (emulated) | The accent renders as Canvas on CanvasText (inverse) in light and dark. axe reports `color-contrast` on the nameplate text in forced-colours emulation on **both `main` and this branch**. This is an axe limitation: it does not model forced colours, and the screenshots show black on white. It is not caused by this change. |
| Maths | R2 ∥ RL = 4.7k·10k/14.7k = 3.197 kΩ. Loaded Vout = 9 × 3.197/13.197 = **2.18 V**. Ideal = 9 × 4.7/14.7 = **2.88 V**. Error = 2.180/2.878 − 1 = **−24.2 %**. The loaded formula is the ideal divider with R2 replaced by R2 ∥ RL, which is correct. Both lessons quote the same 2.88 V, 3.20 kΩ, 2.18 V and 24 %. |
| Readouts, worked example, typed from the keyboard | EN: Output 2.18 V, Unloaded 2.88 V, Error -24.2%, output impedance 3.2 kΩ, load current 218 µA. ES: 2,18 V / 2,88 V / -24,2 % / 3,2 kΩ / 218 µA. Default 10k/10k/10k: 3 V / 4.5 V / -33.3%. |
| Keyboard only, EN and ES (1280 px) | Pass. I tabbed to the R2 box, typed `4.7k`, pressed Enter, tabbed to the Load switch and pressed Space twice. Each time the visible nameplate, the heading's accessible name and the drawing's `img` name all switched between the ideal and loaded forms. Focus stayed on the switch. The readouts went back to their unloaded values. No console errors or warnings, no page errors, and no Iosevka request with the load on. |
| Prerendered HTML | EN and ES both ship the ideal form: sr-only `Vout = Vin × R2 / (R1 + R2)` plus the `aria-hidden` visible `Vout = Vin · R2 / (R1 + R2)`. There is no `R2||RL` in the static HTML, and there were no hydration errors. |
| Other instruments (Panel backward compatibility) | Panel head and whole-panel screenshots of `ohm-law` and `resistor-network` (series and parallel) in EN and ES, at 375 and 1280 px, light and dark, are **byte-identical** to a `main` build. Accessible names are unchanged. The ideal divider is also byte-identical at 1280 px. At 375 px it differs only because the new prose above it moves the panel to a different sub-pixel `top`. Visually it is the same and the same height. Its heading name changes from `·` to `×` by design. |
| Layout, 375/900/1280 px, EN/ES, light/dark | No horizontal scroll and no clipped heading in either state. The loaded form is one line at 900 and 1280 px and two lines at 375 px, where the strip goes from 37 to 62 px. At 320 px with the load on it is two lines, with no horizontal scroll. |
| Wrap thresholds, fresh page per width | The loaded form wraps at a viewport of **≤ 495 px**, the ideal form at **≤ 365 px**. The shift therefore happens between 366 and 495 px. The design doc said 494 and 364; fixed below. |
| Iosevka slice sizes (fetched from Google Fonts) | `math` 81,740 B and `symbols` 63,372 B. Matches the doc. |
| CLAUDE.md Angular rules | `input()` and `computed()` are used, `[class.x]` bindings, native `@if`/`@for`. Zero hits under `src/` for `ngClass`, `ngStyle`, `HostBinding`, `HostListener`, `standalone: true`, `ChangeDetectionStrategy`, `any`, `@Input(`/`@Output(`, `*ngIf`/`*ngFor`, `console.log`. |
| Repo hygiene | `git diff --check` is clean, all changed files are LF and 644, there are no untracked files, and `package.json` and `pnpm-lock.yaml` are unchanged. |
| CLAUDE.md workflow vs tooling | Every path it names exists. `pnpm content`/`pnpm build`, `tools/axe-check.mjs` (all routes × 4 theme states), the CI `pnpm install --frozen-lockfile && pnpm build`, merge commits (PR #1) and the README compose deploy all match. See S1 and S2. |

### Findings

#### Resolution (second pass)

| # | Severity | Status | Evidence |
|---|---|---|---|
| m-1 | Minor | **Resolved** | Option (a) was implemented (`headingAlt`, a shared grid cell, an invisible `aria-hidden` reserve). The switch `top`, strip height and grille edge are identical across off → on → off in 90 of 90 runs: 15 widths from 320 to 1280 px, EN/ES, light/dark/forced/reduced, nameplate in view. |
| m-2 | Minor | **Resolved** | EN and ES now define `∥` and say that `R2\|\|RL` is shorthand for R₂ ∥ R_load / R_carga and not a C logical OR. |
| S1 | Suggestion | **Resolved** | `course-reviewer.md` has a "Per-change verification" mode that matches CLAUDE.md step 4. Its edit restriction is now limited to the full review, and its build line uses `flock`. |
| S2 | Suggestion | **Resolved** | CLAUDE.md steps 3 and 4 now say to copy `dist/electronics` inside the same `flock` and run axe on the copy. |
| S3 | Suggestion | Open (new, does not block) | `.claude/agents/course-reviewer.md:75`: "### Classification" says "This applies to both modes", but it is nested under "## Full review", while the per-change section points to it ("see Classification"). Move Classification up to a top-level `##` section between the two modes, and leave Deliverables under Full review. |

#### First-pass findings (as raised)

| # | Severity | Area | Location | Recommendation |
|---|---|---|---|---|
| m-1 | Minor | Accessibility / Design | `src/app/ui/panel.ts` (h3), `src/app/widgets/divider/divider.ts` (`LOADED_HEADING`); trade-off recorded in `docs/DESIGN-PIXEL-ART.md` §Nameplate formulas | At viewports of 366–495 px the loaded form wraps, so switching the load on grows the nameplate by 25 px. Everything below it moves down 25 px, including the Load switch the reader just pressed (57 % of its 44 px height), and switching off moves it back up. Measured in Chromium: scroll anchoring cancels the shift only when the nameplate is above the viewport. When the nameplate is in view, which is the case the new prose asks for ("watch the formula … change as you do"), the switch moves 25 px. On 375×812 and 393×852 viewports, with the nameplate just under the masthead, the switch is on screen and moves on every toggle. WebKit was not tested. This is not a strict WCAG 2.2 AA failure, because it is user-initiated and not a change of context. It is still a regression from `main`, where toggling never moved the switch. **Fix (owner's choice): reserve the taller form's height so both states are the same size.** (a) Preferred: render both forms in the same grid cell (`display: grid` on the visible wrapper, both in `grid-area: 1 / 1`, the inactive one `visibility: hidden` and `aria-hidden`). The strip then always takes the height of the taller form at any width and language, with no magic numbers. This needs a backward-compatible Panel input for the alternate heading, and the ideal state gets the two-line strip only below 496 px. (b) Simpler: a container-query `min-height` of two lines on the divider's h3 at narrow panel widths. It hard-codes a threshold that depends on font metrics. (c) A visible loaded form short enough to stay on one line at 375 px, such as the `Rp` option in the design doc. It was rejected there because it no longer matches the prose. |
| m-2 | Minor | Pedagogy / Content parity | `content/en/00-fundamentals/03-voltage-divider.md:42-45`, `content/es/00-fundamentals/03-voltage-divider.md:45-48` | The reader meets three notations for "in parallel" (the words, `∥` in the prose formula, `\|\|` on the nameplate) and two names for the load (`R_load`/`R_carga` in the prose, `RL` on the nameplate and the drawing). Nothing says they are the same thing. "Written out in full" implies it but does not state it. `∥` is not defined anywhere in the course, and `\|\|` means logical OR in C/Arduino, which this audience meets (the same lesson targets an ATmega328P ADC). Add one clause in both languages. EN: "Written out in full, the loaded form on the nameplate (where `R2\|\|RL` is the instrument's shorthand for R₂ ∥ R_load, R₂ in parallel with the load) is:". ES: «Escrita entera, la forma con carga de la placa (donde `R2\|\|RL` es la abreviatura del instrumento para R₂ ∥ R_carga, R₂ en paralelo con la carga) es:». |
| S1 | Suggestion | Docs (workflow) | `CLAUDE.md` step 4 vs `.claude/agents/course-reviewer.md` | Step 4 names `course-reviewer.md` as the verifier's method and lets the verifier fix trivial issues. That file says it edits only `REVIEW.md`/`BIBLIOGRAPHY.md`, lists roadmap and bibliography deliverables, and builds without `flock`. Add a short "Per-change verification" section to `course-reviewer.md` that mirrors step 4, so the two instructions do not conflict. |
| S2 | Suggestion | Docs (workflow) | `CLAUDE.md` step 3 | Step 3 wraps builds in `flock` but does not say to run axe on a private copy of `dist/electronics`, which the `tools/axe-check.mjs` header asks for whenever builds may run at the same time. Parallel agents make that likely. Add: "run axe on a private copy (`cp -r dist/electronics /tmp/<name>`, then `AXE_TOOLS_DIR=… node tools/axe-check.mjs /tmp/<name>/browser`)". |

### Fixed during verification

- `docs/DESIGN-PIXEL-ART.md` §Nameplate formulas, "Layout cost": the wrap
  thresholds were 1 px off. "494 px" is now "495 px" and "364 px" is now
  "365 px". I measured with a fresh page per viewport width (363–366 and
  493–496 px) in the same Playwright Chromium, with identical results in EN
  and ES. This edit only touches the doc. The build output is unaffected.
- Second pass: in the `panel.ts` row of `docs/DESIGN-PIXEL-ART.md`'s file
  table, "Without `headingAlt` the markup and rendering are unchanged" was not
  accurate. Compared with `main`, a plain-string heading now sits in a wrapper
  `<span>`, but it renders byte-identically. It now reads "nothing is reserved
  and the rendering is unchanged (a plain-string heading gains only a wrapper
  `<span>`)". This edit only touches the doc.

### Ready to merge: yes

First pass: no, because m-1 and m-2 were open. Second pass: **yes**. m-1, m-2,
S1 and S2 are resolved and I re-verified each one. Build and axe pass with the
load off and on. The keyboard and switch-stability tests pass in EN and ES.
The other instruments are byte-identical to `main`. No Blocker, Major or Minor
finding is open in this change's scope. S3 is a Suggestion and does not block
the merge.

## 0. Verification pass (2026-10-01)

This is an independent check of the fixes made after the original review
(§1 onwards, kept below as history). Branch `pixel-art-and-roadmap`,
uncommitted working tree, compared with `main` (`334e4d0`). I re-checked every
claim the fixing agents made. I did not take any of their reports on trust.

**Ready to merge: yes.** Every Blocker, Major and Minor finding in this
branch's scope is resolved. The original review had 12 Major and 18 Minor
findings. This pass found 6 new Minor findings, and I fixed all six. What
remains is future roadmap work: the rest of the A7 gates, the A5 references
pipeline, and the module 03 intro text. There are also four Suggestions.
None of these blocks the merge.

### 0.1 Verdict per area

| Area | Original verdict | Now | Reason |
|---|---|---|---|
| Plan (`ROADMAP.md`) | Needs work | **Ready** | Kirchhoff (00-04), multimeter (00-05), AC signals (02-01) and oscilloscope (02-02) added. Inversions removed. §3.1 safety policy and Track H added. I recomputed both totals from the module tables: 7+5+7+6+5+5+6+4+6+7+5+6 = **69 lessons** and 7+4+7+6+5+5+6+4+6+7+5+4 = **66 instruments**, and every module count line matches its table. |
| Design (pixel skin) | Needs work (small) | **Ready** | The container-query layout fills 79–86 % of the screen at 900 and 1280 px and 80–81 % at 375 px (measured). The glyph fallback chain is live: VT323 and the 4 KiB JetBrains Mono Greek slice load, and `document.fonts.check('20px "JetBrains Mono"', 'Ω')` is true. |
| Accessibility | Needs work | **Ready** | axe: 0 violations on 33 routes × 4 theme states. Keyboard operation, focus, 44 px targets and 375 px layout verified on all three instruments in EN and ES. |
| Code | Ready | **Ready** | `pnpm build` passes. No CLAUDE.md rule violations. `package.json` and `pnpm-lock.yaml` are unchanged. |
| Content (module 00) | Needs work | **Ready** | M-01 and M-02 are fixed in both languages. I recomputed every number in lessons 01–03. EN/ES parity holds for every changed passage. |
| References | Needs work | **Needs work (by design)** | The bibliography mappings are consistent with the roadmap. The A5 pipeline (`references:` front matter, `bibliography.yaml`) is still future roadmap work. |

### 0.2 Build and axe

- **Build** (Node v22.23.2): `pnpm build` exits 0, "Prerendered 33 static
  routes". `main.js` 312.31 kB raw / 87.38 kB transfer; `styles.css`
  10.14 kB / 2.53 kB; no budget warnings. I re-ran it after my own edits and
  got the same output and the same `main` hash. My only code edit is a
  comment.
- **axe** (`tools/axe-check.mjs`, axe-core 4.13.0, Playwright Chromium):
  "33 routes × 4 theme states = 132 pages", 0 violating nodes in `light`,
  `system-dark`, `dark` and `light-forced`. Exit 0. I ran it on a private copy
  of `dist/electronics`, both before and after my edits.
- `tools/axe-check.mjs` loads Playwright and axe from `AXE_TOOLS_DIR`. It adds
  no dependency. Neither the build nor `tsconfig.app.json` touches it.

### 0.3 How this was checked

- **Diff review.** I read the full diff against `main`, plus every untracked
  file.
  - CLAUDE.md patterns: zero hits under `src/` for `ngClass`, `ngStyle`,
    `HostBinding`, `HostListener`, `standalone: true`,
    `ChangeDetectionStrategy`, `$any(`, `: any`, `as any`, `@Input(`,
    `@Output(`, `*ngIf` and `*ngFor`.
  - Instrument CSS reads no prose tokens. No blurred shadows, and
    `border-radius` appears only as `0`.
  - No `console.log` or `debugger` left in `src/`.
- **Contrast.** I recomputed ratios with the WCAG 2.x formula.
  - All 27 rows × 2 themes = 54 ratios in the DESIGN-PIXEL-ART contrast table
    match the hex values in `_pixel.scss` to two decimals, and all pass.
  - All 26 palette rows in the design doc match `_pixel.scss` exactly.
  - Prose tokens: light `--faint` `#656e6d` gives 4.62 on `--bg` and 5.06 on
    `--surface`. Dark `#798684` gives 4.95 and 4.60. Light `--copper`
    `#a5592a` on `--bg`: 4.55. Light `--warn` `#995a12` on `--warn-soft`: 4.55.
- **Playwright** (Chromium 1243 from `$AXE_TOOLS_DIR`; a
  throwaway script outside the repo, against a private copy of the build):
  - **Console and hydration, every route.** All 33 routes in light and dark:
    no console errors or warnings, no page errors, no duplicate `id`s, no
    `label[for]` pointing at a missing element, and no radio group shared
    between two fieldsets.
  - **Layout.** All 6 lesson routes at 375, 900 and 1280 px, in light and
    dark, with the divider's load switched on:
    - `scrollWidth == clientWidth`, and no `.pix` element extends past the
      viewport;
    - every key, switch, text box and slider is at least 44 px tall, and every
      button and key at least 44 px wide;
    - schematic labels render at 15.4–17.7 px at 375 px, 19.4–22.3 px at
      900 px and 18.5–21.3 px at 1280 px.
  - **Keyboard, `ohm-law`.**
    - Arrow keys move the radio selection. Focus ring: `solid 2px #8a3f12`.
    - Default 9 V / 470 Ω gives `172 mW`, tone `warn`, note "> 1/10 W".
    - Typing 24 + Enter gives `1.23 W`, tone `danger`.
    - Typing 1 + Enter gives `2.13 mW`, tone `signal`.
    - The slider's arrow keys move the voltage (24 V → 23.9 V).
    - Text boxes are named "Voltage, exact value"; sliders keep "Voltage".
  - **Keyboard, `resistor-network`.**
    - Enter on Add twice takes the network to 4 resistors; Add disables and
      focus lands on Remove.
    - Space on Remove twice takes it back to 2; Remove disables and focus
      lands on Add.
    - Three Enter presses with no wait in between still end with focus on
      Remove. The agent's note that this "needs a render between presses" did
      not reproduce.
    - The radio arrows switch to parallel.
  - **Keyboard, `divider`.** Typed R2 = 4.7k (ES: `4,7k`), pressed Space on
    the load switch, then typed load = 10k. The readouts show Output 2.18 V,
    Unloaded 2.88 V, Error −24.2 % (ES: 2,18 V, 2,88 V, −24,2 %), which
    matches the lesson. The text boxes are named "R1, exact value" (ES:
    "R1, valor exacto").
  - **Theme and media.**
    - A stored `dark` theme under OS light gives the dark case colours.
    - Under reduced motion the flow animation is `none`.
    - In forced colours the segment LEDs draw a 3 px solid border and the
      selected one is filled.
- **Prerender vs hydration ids.** The prerendered HTML numbers the controls
  `ctl-5…7` on the EN divider and `ctl-2…4` on series/parallel, because the
  counter runs across routes in one prerender process. After hydration the
  client numbers them from `ctl-0`. Label-to-slider pairs are intact on every
  lesson both before and after hydration, because `id` and `for` are both
  bindings. The comment in `control.ts` that claimed the ids were "stable
  across hydration" was wrong, and I corrected it (V-01).
- **Screenshots.** I retook all eight with the designer's own script (headless
  Edge, same viewport sizes):
  - three are byte-identical to the committed files;
  - four differ only where the current-flow animation was caught at a
    different frame;
  - `ohms-law-light.png` showed the old **dot** (signal) glyph on 172 mW,
    where the current build shows the warn **triangle**. It predated the m-10
    fix, so I replaced it (V-05).
  - I also viewed the committed PNGs directly.
- **Content maths.** Recomputed by hand:
  - M-01: (I/2)²·1 Ω = I²/4 per resistor, against I²·0.5 Ω = I²/2 for the
    single part, so **half**. Against one 1 Ω resistor carrying the full
    current, I², it is a quarter.
  - M-02: 10 k ∥ 10 k = 5 k, plus 10 k = 15 k exactly, using only parts from
    the drawer.
  - m-08: 10 k ∥ 3.3 k = 2.48 kΩ ≈ 2.5 kΩ, and 12 V × 3.3/13.3 = 2.98 V ≈
    3.0 V.
  - Lesson 01: 13.6 mA, 41 mW, 100 mA, 2.2 W.
  - Lesson 02: 1 V / 9 V split; 10 MΩ against 1 kΩ is 0.01 %, against 1 MΩ
    is 9.1 %.
  - Lesson 03: the loading error is 4.8 % for equal resistors and approaches
    9.1 %. The 5 kΩ output impedance means a 500 kΩ load drops the output
    about 1 %. The worked example gives 2.88 V, 3.20 kΩ, 2.18 V and −24 %.
  - Every number is correct in EN and ES.
- **Hygiene.**
  - `git diff --check` is clean, and `file` finds no CRLF.
  - `dist/`, `src/app/content-generated/` and `public/sitemap.xml` are still
    ignored.
  - No secrets: the only "token" hits are design tokens.
  - The largest new file is an 87 KB PNG; the eight screenshots total about
    590 KB.

### 0.4 Resolution of the original findings

Status key: **Resolved** · **Partially** · **Open-by-design** (future roadmap
work) · **Open**.

| ID | Status | Evidence |
|---|---|---|
| M-01 | Resolved | EN `02-series-and-parallel.md:82-89`, ES `:86-94`: "*half* the power of the single part it replaces (and a quarter of what one 1 Ω resistor would…)". Maths re-derived in §0.3. |
| M-02 | Resolved | EN `:76-80`, ES `:80-83`: two 10 kΩ in parallel plus 10 kΩ in series gives exactly 15 kΩ. |
| M-03 | Resolved | `ROADMAP.md:229` adds `00-04-kirchhoff` with the `kirchhoff` instrument. Plain-text pointers in EN `02:39-45`, ES `02:41-47`, EN `03:19`, ES `03:19-20`. |
| M-04 | Resolved | `ROADMAP.md:257` adds `02-01-ac-signals` (`waveform-rms`), and 02-05 carries the complex-numbers sidebar. |
| M-05 | Resolved | `ROADMAP.md:230` adds `00-05-multimeter` and `:258` adds `02-02-oscilloscope`. Module 07 keeps `07-04-probing`. The 07 and 02 `_module.md` summaries are reworded in EN and ES, and the lesson 02 multimeter pointer is at EN `:101`, ES `:106`. |
| M-06 | Resolved | `ROADMAP.md:30`: `inductor-derating` is now static, the saturating ramp moves to 05-02, ESR stays qualitative in 01-02, and θ is taught in 00-06. |
| M-07 | Resolved | `ROADMAP.md` §2 Track H: owner, `hardware/reference-board/`, milestones H0–H5, freeze after 07, tested board before 11. |
| M-08 | Resolved | `ROADMAP.md:163` §3.1: ceilings, a never-suggested list, and a table of mandatory `:::safety` callouts per lesson. |
| M-09 | Resolved | `ROADMAP.md:96-98`: A2, A3 and A4 "done when" require text equivalents, and A3 adds a service-level output cap and a playing indicator. |
| M-10 | Resolved | `panel.ts:115` `@container panel (min-width: 680px)`. Measured fill: 86 % at 900 px, 79–80 % at 1280 px, 80–81 % at 375 px (target ≥ 70 %). |
| M-11 | Resolved | `_pixel.scss:121`: `--pix-font` is VT323, then JetBrains Mono, then Iosevka Charon Mono, then `--mono`. DESIGN-PIXEL-ART §Glyph coverage corrects the old claim. Fonts load in the browser (§0.3). The A7 glyph-coverage check is Open-by-design (`ROADMAP.md:102`, A8 status). |
| M-12 | Resolved | `styles.scss:19,58,82` retune `--faint`. `lesson-body.ts:16` uses `<div role="note">`. axe: 0 on 132 pages. Making axe a **build gate** is roadmap A7, Open-by-design. Today it is a script, `tools/axe-check.mjs`. |
| m-01 | Resolved | `ROADMAP.md:396`: 69 lessons / 66 instruments. Recomputed in §0.1. |
| m-02 | Resolved | `ROADMAP.md:38`: one-question briefs for `zener-clamp` (`:282`), `boost`, `inrush`, `electret-bias`, `relay-driver` and `ground-loop`; `cap-charge` becomes `cap-holdup`; `stackup` is cut. |
| m-03 | Resolved | `ROADMAP.md:39`, `:287`: each topic has one home, and flyback (09-02) now precedes the H-bridge (09-03). |
| m-04 | Resolved | `ROADMAP.md:78`: finishing 00 runs in parallel with A1–A4. |
| m-05 | Resolved | `ROADMAP.md:106`: a table of symbols by first use. |
| m-06 | Resolved | `ROADMAP.md:389` (IPC-2152 curve fit or IPC-2221), `:391` (Wadell, with validity range). |
| m-07 | Resolved | `ROADMAP.md:352`: computed LC-filtered audio, carrier drawn at a scaled-down frequency. |
| m-08 | Resolved | EN `03-voltage-divider.md:75-79`, ES `:79-84`; follow-through at `ROADMAP.md:326`. |
| m-09 | Resolved | ES `03-voltage-divider.md:55-56`: "se queda por debajo de un 10 %". |
| m-10 | Resolved | `ohm-law.ts:193`: `warn` between 0.1 and 0.25 W, `danger` above. Verified live at 172 mW, 1.23 W and 2.13 mW. |
| m-11 | Resolved | EN `03:37`, ES `03:39`: `load="none"` removed. No other `load=` in `content/`. The unknown-prop build check is A7, Open-by-design. |
| m-12 | Resolved | `resistor-network.ts:252-258` moves focus to the sibling button. Verified by keyboard, including rapid presses. |
| m-13 | Resolved | `ohm-law.ts:132`, `resistor-network.ts:159`: per-instance radio names. No merged radio groups on any route. |
| m-14 | Resolved | `divider.ts:129`, `ohm-law.ts:162`: nameplates use `·`, and the accessible name keeps `×`. |
| m-15 | Resolved | `_pixel.scss:146`: 16 units at ≤ 520 px. Labels measured at 15.4–17.7 px at 375 px. |
| m-16 | Resolved | `schematic.ts:82`: dim fades strokes to 0.55 only, and labels switch to muted ink (6.50 / 6.80). Both new pairs are in the design table and verified. |
| m-17 | Resolved (fixed during verification) | ARCHITECTURE.md §2, §3, §4.3 and §4.8 updated to the current build (V-02). |
| m-18 | Resolved (finished during verification) | DESIGN-PIXEL-ART §Verification was rewritten by the design agent, but its last bullet still said `--faint` fails. I updated it (V-03). |
| s-01 | Resolved | `_pixel.scss:289-301,375-381`: the LED is drawn with border and background, with `forced-color-adjust: none`. Verified in forced colours. |
| s-02 | Resolved | `schematic.ts:110`: the highlight stroke is 4 units. |
| s-03 | Resolved | `control.ts:197-199`, `ui.ts` `exactValue`. Verified names: "R1, exact value" and "R1, valor exacto". |
| s-04 | Resolved | `control.ts:36`: `commitText(entryEl.value)`, and the slider uses `rangeEl.valueAsNumber`. No `$any` left. |
| s-05 | Resolved | `ROADMAP.md:298`: pull-up paragraph in 04-04. |
| s-06 | Open-by-design | Recorded at `ROADMAP.md:275`. The module 03 intro text is written with module 03. |
| s-07 | Partially | The axe script exists (`tools/axe-check.mjs`). The widget-prop, glyph and contrast-table scripts are A7 (`ROADMAP.md:101`). |
| s-08 | Open-by-design | The A5 `es:` alternate edition is planned (`ROADMAP.md:99`). The pipeline is not built yet. |

**Totals (38 original findings):** 35 Resolved, 1 Partially, 2
Open-by-design, 0 Open. All 12 Major and all 18 Minor findings are resolved.

### 0.5 New findings from this pass

| ID | Severity | Area | Location | Finding | Recommendation / status |
|---|---|---|---|---|---|
| V-01 | Minor | Code | `src/app/ui/control.ts:7-8` | The comment said a counter "keeps label/for pairs stable across hydration" because "server and client instantiate controls in the same order". That is false. The prerender counter is shared across routes (static HTML `ctl-5`, client `ctl-0`). Pairs stay correct only because hydration rewrites both bindings. | **Fixed during verification:** the comment now describes the real behaviour. |
| V-02 | Minor | Code / docs | `ARCHITECTURE.md` §2, §3, §4.3, §4.8 | Stale after this branch: the callout row said `<aside>`; the bundle table said 297 kB / 3.8 kB; the directory map lacked `src/styles/_pixel.scss`, `tools/axe-check.mjs` and `docs/`; line counts for `ui/`, `schematic/`, `widgets/` and `i18n` were out of date. This extends m-17. | **Fixed during verification:** all figures match the current build and `wc -l`. |
| V-03 | Minor | Docs | `docs/DESIGN-PIXEL-ART.md:488-491` | The last "known gaps" bullet still said `--faint` is 2.74:1 / 4.20:1 and fails AA. The token change made that untrue. | **Fixed during verification:** it now gives the new ratios (4.62 / 4.95) and the axe result. |
| V-04 | Minor | Plan / docs | `docs/ROADMAP.md:5`, `:49-50`, `:102` | Three stale statements: the status line said the skin "merges after the M-10 layout fix", which has landed; the follow-ups list said its items were "not done here", but all of them are done; and A8 read as undecided, although DESIGN-PIXEL-ART §Glyph coverage records the font decision. | **Fixed during verification:** the status line, the follow-ups note and an A8 "Status" sentence now match reality. A8's remaining item, the A7 glyph check, stays open by design. |
| V-05 | Minor | Design / docs | `docs/design/ohms-law-light.png` | The screenshot showed the 172 mW Power readout with the signal **dot**. The build shows the warn **triangle** (m-10), so the design doc's screenshot contradicted the code. | **Fixed during verification:** I retook it with the designer's script. It differs from the old file only in that glyph's bounding box. |
| V-06 | Minor | Repo hygiene | `docs/*.md`, `docs/design/*.png`, `.claude/agents/*.md` | These untracked files had mode 755 and `core.fileMode=true`, so they would have been committed as executables. Every tracked file in the repo is 100644. | **Fixed during verification:** `chmod 644`. `tools/axe-check.mjs` keeps its executable bit, since it has a shebang. |
| V-07 | Suggestion | Code | `control.ts:11`, `ohm-law.ts:132`, `resistor-network.ts:159` | Module counters are not reset per prerendered page, so static and hydrated ids differ. This is harmless today: there are no hydration errors, ids are unique and pairs match. It would matter if CSS, tests or deep links ever relied on these ids. | Leave as is. If ids ever need to be stable, derive them per render. |
| V-08 | Suggestion | Accessibility | DESIGN-PIXEL-ART §Verification ("Not re-verified") | Firefox and WebKit were not re-checked after the container query and the new font stack. Only Chromium is installed in the WSL tools folder, and this pass did not cover them either. | Run one Firefox/WebKit render pass at 375 and 900 px before deploy, or add both engines to the A7 axe run. |
| V-09 | Suggestion | Accessibility | `styles.scss` prose tokens | Three pairs fall below 4.5:1: light `--faint` on `--surface-2` (4.32), dark `--faint` on `--surface-2` (4.13), and light `--copper` on `--copper-soft` (4.19). None is rendered today: text on `--surface-2` is `--ink`, and the key callout label uses `--copper-ink` at 5.32. Light `--copper` on `--bg` sits at 4.55, with almost no margin. | Extend the `styles.scss` comment to name the safe backgrounds, and include the prose tokens in the A7 contrast-table script. |
| V-10 | Suggestion | Docs | `README.md` | The README does not mention `tools/axe-check.mjs`, but ROADMAP A7 says the gates are "documented in README". | Add a "Checks" paragraph when A7 lands. The script's header documents usage until then. |

**New findings:** 0 Blocker, 0 Major, 6 Minor (all fixed during verification),
4 Suggestions.

### 0.6 Fixes made during verification

1. `src/app/ui/control.ts`: corrected the hydration comment (V-01).
2. `ARCHITECTURE.md`: updated the design-system size, the directory map
   (`tools/axe-check.mjs`, `docs/`, `src/styles/_pixel.scss`), line counts,
   the total, the callout element (`<div role="note">`), the
   per-instrument chunk size and the bundle table (V-02, m-17).
3. `docs/DESIGN-PIXEL-ART.md`: rewrote the stale `--faint` bullet (V-03, m-18).
4. `docs/ROADMAP.md`: updated the status line, the follow-ups note and the A8
   status (V-04).
5. `docs/design/ohms-law-light.png`: retook the screenshot (V-05).
6. `chmod 644` on new docs, screenshots and agent files (V-06).

I made no design or content decisions. After these edits, `pnpm build` and the
axe run were repeated, with the results in §0.2.

---

*The original review follows, unchanged, as history.*

Reviewer pass on 2026-10-01, branch `pixel-art-and-roadmap`, uncommitted working
tree. Scope: `docs/ROADMAP.md`, the pixel-art changes (`git diff` plus
`src/styles/_pixel.scss`), `content/{en,es}/00-fundamentals/*.md`, and the
course bibliography (`docs/BIBLIOGRAPHY.md`, written alongside this file).

Nothing under review was edited. Only this file and `docs/BIBLIOGRAPHY.md` were
written.

---

## 1. Executive summary

| Area | Verdict | One-line reason |
|---|---|---|
| Plan (`ROADMAP.md`) | **Needs work** | Sound skeleton and workflow. But Kirchhoff's laws and AC fundamentals are missing, the multimeter and scope lessons come after modules that rely on them, three lessons depend on later ones, and the totals are wrong (67 lessons, not 62). |
| Design (pixel-art skin) | **Needs work** (small) | Well built, token-driven, theme-correct, and the build passes. Two issues: the schematic sits in a screen three times its size on desktop, and the chosen font lacks glyphs that modules 02–05 will need. Fix the layout before merging. Resolve the glyphs before module 02. |
| Accessibility | **Needs work** | The skin itself is clean: axe finds no violations inside `.pix` on all 6 lessons × 3 theme states, and keyboard, focus, reduced motion, more-contrast, forced colours and 375 px were verified. The site is not clean: every route fails axe on older prose styles, which CLAUDE.md forbids. |
| Code | **Ready** | Follows the CLAUDE.md Angular rules. `pnpm build` passes with 33 routes. Only minor items. |
| Content (module 00) | **Needs work** | Lesson 02 has two factual errors, in both languages. Every other number checked is correct, and EN/ES parity is close. |
| References | **Needs work** | `docs/BIBLIOGRAPHY.md` now has 51 verified sources covering modules 00–11. The A5 pipeline (`references:` front matter, `bibliography.yaml`) does not exist yet, and no lesson cites anything. |

**Findings:** 0 Blocker, 12 Major, 18 Minor, 8 Suggestion (38 total).

**Top five actions**

1. Fix the two factual errors in `02-series-and-parallel` (EN and ES): the
   "quarter of the power" claim (M-01) and the 10 k/33 k drawer example (M-02).
2. Fix the schematic screen layout in `panel.ts` before merging the skin (M-10).
3. Revise the roadmap:
   - add lessons on Kirchhoff's laws and on AC/RMS/dB (M-03, M-04);
   - move the multimeter lesson into 00 and the scope lesson ahead of 02 (M-05);
   - remove the three dependency inversions (M-06);
   - correct the totals (m-01);
   - add a safety policy (M-08).
4. Clear the existing axe failures on prose: the `--faint` tokens, the
   figcaption `code`, and `aside` used for callouts. Then land the A7 axe gate,
   so the CLAUDE.md "must pass all AXE checks" rule is enforced (M-12).
5. Before module 02:
   - decide how to handle τ, β, θ, arrows, subscripts and ∥, which neither
     VT323 nor IBM Plex Mono contains (M-11);
   - add non-visual and non-audio equivalents to the A2, A3 and A4 primitives
     (M-09).

**Build:** `pnpm build` passes under Node v22.23.2: "Prerendered 33 static
routes", `styles.css` 9.86 kB raw / 2.47 kB transfer, `main.js` 304.37 kB,
no budget warnings.

---

## 2. Method

- Read CLAUDE.md, README.md, ARCHITECTURE.md, the roadmap, the design doc,
  every changed source file, and all six lesson files.
- Viewed all eight screenshots in `docs/design/`.
- Recomputed **38 contrast pairs** from the hex values in `_pixel.scss` with
  the WCAG 2.x relative-luminance formula. Every one matches the design
  doc's table to two decimals (0 mismatches), including the tightest, 4.65
  for light accent text on the LCD. Also computed further pairs the doc does
  not list (see §5.3).
- Downloaded VT323 and IBM Plex Mono from Google Fonts and read them with
  fontTools: `cmap` coverage, x-height, digit advance.
- Served `dist/electronics/browser` and drove it with Playwright:
  - **Microsoft Edge (Chromium)**: axe-core 4.10.3 with tags wcag2a/aa,
    wcag21a/aa, wcag22aa and best-practice. Run on 10 routes in light,
    system-dark and explicit-dark (`wb-theme=dark`).
  - **Edge, interaction checks**: a Tab walk, keyboard operation of every
    control type, 375 px overflow and tap-target checks, and emulated
    `prefers-reduced-motion`, `prefers-contrast: more` and
    `forced-colors: active`.
  - **Firefox and WebKit** (Playwright builds): render checks in light, dark
    and at 375 px.
- Checked numbers and worked examples by hand, and reproduced the divider's
  worked example in the live instrument.

What this does not cover: real Safari on macOS or iOS (Playwright WebKit on
Windows is close to Safari but not the same), a real screen reader, and
real touch devices.

---

## 3. Findings (sorted by severity)

### Major

| ID | Area | Location | Finding | Recommendation |
|---|---|---|---|---|
| M-01 | Technical accuracy | `content/en/00-fundamentals/02-series-and-parallel.md:187-191`; `content/es/…/02-series-and-parallel.md:194-199` | The text says each of two paralleled 1 Ω resistors "dissipates a quarter of the power a single 0.5 Ω part would". That is wrong. With total current I, the single 0.5 Ω part dissipates 0.5·I², and each 1 Ω part dissipates (I/2)²·1 = 0.25·I². That is **half** the single part's power. "A quarter" is only true when compared with one 1 Ω resistor carrying the full current. | Reword in both languages: "each dissipates half the power a single 0.5 Ω part would, and a quarter of what one 1 Ω resistor would carrying the whole current". |
| M-02 | Technical accuracy | EN `02-series-and-parallel.md:182-185`; ES `:189-192` | "Need 15 kΩ and have a drawer of 10 kΩ and 33 kΩ? A 10 kΩ in series with a 4.7 kΩ…" The answer uses a part that is not in the drawer. | Use parts from the drawer: 10 kΩ in series with two 10 kΩ in parallel gives exactly 15 kΩ. That also exercises both rules from the lesson. Alternatively, change the drawer to 10 kΩ and 4.7 kΩ. |
| M-03 | Plan | `ROADMAP.md` §4, module 00 | Kirchhoff's current and voltage laws do not appear anywhere in 67 lessons. Thévenin (00-05), bridges (10-02), the H-bridge and every node analysis depend on them. The series/parallel lesson uses them without naming them. | Add `00-03-kirchhoff` ("Kirchhoff's laws: nothing is lost at a node or around a loop") before the divider, and renumber the unpublished lessons. Ids are final only once published, so 04 and 05 are free to move. |
| M-04 | Plan | §4, modules 02, 05, 08 | No lesson introduces sine waves, amplitude/peak/RMS, phase, the complex-impedance notation behind "phasor" (02-03), or decibels (needed before the Bode plot in 02-04). 05-04 (rectifier ripple) and module 08 assume RMS and dB. | Add `02-03-ac-signals` ("Sine waves, RMS, phase and the decibel") before reactance. If phasors stay in 02-03, budget a short complex-numbers sidebar. |
| M-05 | Pedagogy | §4, 07-04 and 07-05 | The multimeter lesson comes in module 07, yet 00-02 already discusses meter loading and readers need a meter from the first lesson. The oscilloscope lesson also comes in 07, after five modules that are "mostly watch the waveform change" (Phase A2). | Move "Using a multimeter (and burden voltage)" into module 00 or 01. Move "Using an oscilloscope" to the start of module 02, where `app-trace` first appears. Module 07 keeps the buses. |
| M-06 | Pedagogy | 01-02, 01-04, 03-06 vs 02-02, 02-03, 05-01 | Three dependency inversions: (a) 01-04's `inductor-saturation` "current ramp" needs V = L·di/dt, which 02-02 teaches; (b) 01-02 promises ESR, which needs impedance (02-03); (c) 03-06 `gate-drive-loss` ends in temperature, but θJA first appears in 05-01, and §5 even notes that the "thermal model [is] shared with 03-06". | Introduce thermal resistance in 00-04 (power and heat), where it belongs, so 03-06 and 05-01 both build on it. Move inductor saturation to 02-02, or to 05-02 where it bites. In 01-02, keep ESR qualitative and forward-reference 02-03. |
| M-07 | Plan / scope | §4 module 11; §5 "Needs a real KiCad board in `hardware/`" | Module 11 is told over "one real board you can download and order" (`11-pcb/_module.md`), but no phase owns designing, fabricating and bringing up that board. Realistically that takes months and depends on parts chosen in 08–10. | Add a Phase A or Phase B item: "Reference board". Start it in parallel with module 01, freeze the schematic after module 07, and have a fabricated and tested board before 11 is written. |
| M-08 | Plan / safety | §3 step 8; §4 05-04, 07-04, 09-04 | No safety policy. 05-04's "rectifier + capacitor" implies a mains transformer. 07-04 teaches meters without measurement categories. Relays (09-04) commonly switch mains. The `safety` callout tone exists, but the roadmap never says when it is mandatory. | Add to §3: "Any lesson touching mains, stored energy above ~50 V, Li-ion cells, or meter use on mains must carry a `safety` callout reviewed in step 8." Keep 05-04 on a low-voltage AC transformer secondary. Cite IEC 61010 categories, via the Fluke note in the bibliography, in the meter lesson. |
| M-09 | Accessibility (plan) | §2 A2, A3, A4 | The new primitives carry information that is purely visual (traces, logic lanes) or purely auditory (the filter you can hear). Their "done when" columns require keyboard cursors but no text equivalent (WCAG 1.1.1) and no maximum audio level. | Add to "done when": A2/A4 expose key values through `app-readout` or a visually hidden summary that updates on cursor move. A3 has a hard output-level cap, a visible indicator while playing, and every audible effect is also shown on screen. |
| M-10 | Design | `src/app/ui/panel.ts:79-99` (`.panel__main`, `.panel__figure`) | Measured at 900 px in Edge: on the divider (loaded) and series/parallel pages, the screen is 391×552 and 391×514 px, but the drawing is 371×192 and 371×179. The drawing fills **33 %** of the screen area. Ohm's law fills 56 %. The cause: at ≥700 px the figure is a grid cell stretched to the height of the controls column, and the SVG is width-limited, so it cannot grow. This is the issue spotted in `voltage-divider-loaded-dark.png`. | Either (a) `align-self: start` on `.panel__figure`, optionally with `position: sticky; top: …`, so the screen hugs the drawing and stays in view while the reader adjusts controls below it; or (b) switch to two columns only above a wider panel width (for example `@container` ≥ 1000 px), stacking figure over controls below that. Re-measure: the drawing should fill at least about 70 % of the screen. |
| M-11 | Design | `docs/DESIGN-PIXEL-ART.md` §Font ("It has every glyph the course uses"); `_pixel.scss:116` | Checked with fontTools. VT323 **lacks** τ (U+03C4), β (U+03B2), θ (U+03B8), → and ← (U+2192/2190), subscripts ₁ and ₂ (U+2081/2082), and ∥ (U+2225). The fallback, IBM Plex Mono, also lacks τ, β, θ, Ω and ∥, so they would fall through to a system font. That breaks the "nothing drops to a fallback face" promise. Upcoming instruments need these: `rc-transient` (τ), `bjt-switch` (β), `ldo-thermal` (θJA), `thermistor-divider` (β). The claim is true for module 00 only. | Decide before module 02. Options: (a) adopt ASCII conventions inside instruments ("tau", "beta", "R1"), (b) add a pixel fallback face that covers Greek, or (c) draw these few symbols as SVG like the tone glyphs. Add a glyph-coverage check for instrument strings to A7. Correct the doc. |
| M-12 | Accessibility (pre-existing) | `styles.scss` `--faint` (light `#8a9492`, dark `#6e7a78`); `lesson-body.ts:89-110`; `lesson-body.ts:16` | axe fails on **every route** in all three theme states. Contrast failures: `.brand__tagline`, `.lesson__meta` and the figcaption are 2.74:1 in light and **4.20:1 in dark** (the design doc noted only the light value). The figcaption `code` is 4.40:1 in light. `.pager__label` is 3.9:1 in dark. Callouts use `<aside>` inside `<main>`, which fails `landmark-complementary-is-top-level`. CLAUDE.md requires axe to pass, and ROADMAP §6 requires it on every route. None of this was introduced by the skin. | Darken light `--faint` to at least 4.5:1 on `#eff1ef` (around `#687270`) and lighten dark `--faint` to at least 4.5:1 on `#0f1313` and `#161b1b`. Use `--copper-ink` for the caption `code`. Render callouts as `<div role="note">` or `<section aria-label>` instead of `<aside>`. Make the A7 axe pass a build gate. |

### Minor

| ID | Area | Location | Finding | Recommendation |
|---|---|---|---|---|
| m-01 | Plan | §4 "Total: 62 lessons… about 55 instruments"; §2 A7 "Sixty lessons" | The tables add up to **67 lessons** (5+5+5+6+5+5+6+5+6+7+5+7) and **64 instruments** (3 built and 61 new; §5's own column sums to 61). The plan understates the work by about 8 % on lessons and about 16 % on instruments. M-03 and M-04 add two more lessons. | Fix the totals and re-derive the size estimates. |
| m-02 | Plan | §4: `zener-clamp`, `boost`, `inrush`, `burden-voltage`, `electret-bias`, `relay-driver`, `ground-loop`, `cap-charge`, `stackup` | These instruments have no stated consequence, so the ARCHITECTURE §6 "one question" rule cannot be applied yet. `cap-charge` (a Q = CV readout) and `stackup` ("2 vs 4 layers") read like facts that fit in a sentence, which the rule would cut. | Write the step-2 brief for each before its module starts. Expect to cut or merge `cap-charge` into `rc-transient` and `stackup` into `return-path`. |
| m-03 | Plan | 03-03 vs 05-05; 05-04 vs 11-05; 02-02 vs 09-03; 09-02 vs 09-03 | Overlaps: reverse-polarity protection appears twice; decoupling appears twice; the inductive kick and flyback diode appear in both 02-02 and 09-03. Order: the H-bridge (09-02) needs freewheeling diodes, but flyback comes in 09-03. | Give each topic one home and cross-link the others: reverse polarity in 05-05 only, bulk capacitance in 05-04 and decoupling in 11-05, the inductive kick in 02-02 with 09-03 applying it. Swap 09-02 and 09-03. |
| m-04 | Plan | §1 critical path | "Phase A → 00 finish" blocks 00-04 and 00-05 on all of Phase A, although §5 says they "reuse existing symbols". | Let 00-04 and 00-05 proceed in parallel with A1–A4. They need only A5, A6 and A7. |
| m-05 | Plan | §2 A1 | The symbol list misses parts that later lessons draw: transformer (05-04), potentiometer/variable resistor, thermistor (10-01), strain gauge (10-02), bridge rectifier, logic gates and Schmitt symbol (06), Schottky and TVS variants (03-03), audio jack (08-04). | Extend A1, or accept that workflow step 3 adds these. In that case, list them per module so they are not drawn inline. |
| m-06 | Plan / references | 11-03 `trace-width`; 11-06 `microstrip` | IPC-2152's charts are copyrighted and sold. An instrument that reproduces them needs a licensed source or a published curve fit. For Z₀, the roadmap names no formula source. | Name the source in the step-2 brief: a published IPC-2152 curve fit with attribution, or the older IPC-2221 formula flagged as conservative. Use Wadell's handbook (in the bibliography) for the microstrip equations and state their validity range. |
| m-07 | Plan | 08-05 `class-d` "audible" | A real class-D carrier (hundreds of kHz) cannot be played through Web Audio at 44.1/48 kHz. Played literally, it would alias, which is the subject of 06-06. | State in the brief that the audio is the LC-filtered result, computed rather than played from the carrier. Show the carrier visually at a scaled-down frequency. |
| m-08 | Technical accuracy | EN `03-voltage-divider.md:74-76`; ES `:78-80` | "The ADC input is high impedance — typically megohms". For the SAR ADCs in common microcontrollers this is misleading. The sample-and-hold capacitor needs a low source impedance: the ATmega328P datasheet says the ADC "is optimized for analog signals with an output impedance of approximately 10 kΩ or less". The example's 2.5 kΩ output impedance is fine, so the conclusion stands, but the reason given is wrong. | Reword: "the ADC draws almost no DC current, but its sampling capacitor wants a source below about 10 kΩ; this divider's 2.5 kΩ output impedance is comfortably inside that." Cite the datasheet. Pick this up again in 06-06 and 10-04. |
| m-09 | Content parity | ES `03-voltage-divider.md:53-55` vs EN `:50-51` | EN says the loading error "stays under about 10 %". ES says "se queda en torno al 10 %" ("around 10 %"). The EN statement is the correct bound: 4.8 % for equal resistors, up to 9.1 %. | ES: "se queda por debajo de un 10 %". |
| m-10 | Content / code | `widgets/ohm-law/ohm-law.ts:294`, `:363-368` | Between 0.1 W and 0.25 W the Power readout shows the note "> 1/10 W" with the `signal` tone (dot = nominal). The default 9 V / 470 Ω state (172 mW) shows exactly this mixed message (`ohms-law-light.png`). | Use `warn` for 0.1–0.25 W and `danger` above 0.25 W. |
| m-11 | Content / code | EN `03-voltage-divider.md:36`, ES `:38`; `divider.ts:132-133` | The directive passes `load="none"`, but the widget reads only `rload` and always starts unloaded. The prop is ignored. That is harmless here, but it misleads authors copying the example. | Remove `load="none"` from both lessons, or support it. Extend the A7 build check to flag unknown widget props as well as unknown widget types. |
| m-12 | Accessibility (pre-existing) | `widgets/resistor-network/resistor-network.ts:86-96` | Verified in Edge: pressing Add with the keyboard until the 4-resistor limit disables the button, and focus drops to `<body>`. Remove does the same at the 2-resistor limit. | When a button disables itself, move focus to its sibling, or use `aria-disabled` and keep it focusable. |
| m-13 | Code (pre-existing) | `ohm-law.ts:232` `name="ohm-unknown"`; `resistor-network.ts:61` `name="network-mode"` | Radio group names are hard-coded. Two instances on one page would merge into one group. | Derive the name from a per-instance id, as `Control` does with `nextId`. |
| m-14 | Design | `divider.ts:127`, `ohm-law.ts:341` | VT323's `×` is much smaller than the letters around it, so the nameplate formulas read "Vin x R2" (visible in every screenshot). The designer noted this. | Use `·` in the nameplate, or draw the multiply sign as a small SVG like the tone glyphs. |
| m-15 | Design | `_pixel.scss:121` `--pix-sch-text: 14px` | Measured at 375 px: schematic labels render at 13.5–15.5 px. VT323's x-height is exactly 0.40 em, against 0.516 for Plex Mono, so 14 px VT323 looks like about 11 px of a normal font. Values are repeated in the readouts, but the "prose highlights a part" device relies on reading the drawing. | Increase the schematic label size below 700 px, for example `--pix-sch-text: 16px` inside a media query, and check that labels do not collide. |
| m-16 | Design | `schematic.ts:205-207` (`.sch--dim { opacity: .28 }`) | Dimmed labels and values compute to 1.5–2.1:1 on the screen in both themes. No widget uses `dim` today, but the roadmap's "prose highlights a part while the rest dims" pattern will. | Before first use, either keep dimmed text at ≥4.5:1 (dim strokes only) or hide labels on dimmed parts. Add the pair to the contrast table. |
| m-17 | Code / docs | `ARCHITECTURE.md` §2 ("~380 lines of CSS"), §4.8 (`styles.css` 3.8 kB, `main.js` 297 kB) | Out of date after this change: the build now reports 9.86 kB / 2.47 kB and 304.37 kB. | Update §4.8 and §2 when the skin merges. |
| m-18 | Design / docs | `DESIGN-PIXEL-ART.md` §"Verification and known gaps" | Partly superseded by this review: axe is now run (clean inside `.pix`), keyboard operation is verified, Firefox and WebKit rendering are verified. The dark `--faint` failure (4.20:1) is missing from the doc. | Update the section and point to §5 of this file. |

### Suggestions

| ID | Area | Location | Finding | Recommendation |
|---|---|---|---|---|
| s-01 | Design | `_pixel.scss:266-276`, `:338-352` | Under `forced-colors: active` the segment-key LED (drawn with `box-shadow`) disappears. The selected key keeps a `Highlight` outline, so state is still visible (verified screenshot), but the designed hollow/filled cue is lost. | Draw the LED with `border` and `background`, which survive forced colours. |
| s-02 | Code | `schematic.ts:221-223` | A highlight stroke of 3 units on integer coordinates with `crispEdges` can render as 2 or 4 device pixels depending on scale. | Use 4 units, or offset highlighted paths by 0.5. |
| s-03 | Accessibility | `control.ts:180-202` | The text box and the slider both have the accessible name "R1", so a screen reader announces two controls with the same name. | Keep "R1" on the slider. Give the box `aria-label="R1, exact value"`, or `aria-describedby` the bounds. |
| s-04 | Code (pre-existing) | `control.ts:188`, `:203` | `$any($event.target)` sits against CLAUDE.md's "avoid any". | Use a typed handler, for example `(change)="commitText(entryEl.value)"` with a template ref. |
| s-05 | Pedagogy | 04-04 vs 06-02 | Comparators often have open-drain outputs that need a pull-up, but pull-ups are taught in 06-02. | Add a one-paragraph pull-up explanation in 04-04 with a forward link. |
| s-06 | Pedagogy | §4 module 03 | Transistors appear only as switches. Small-signal amplification is left to op-amps, which is a defensible choice but an unstated one. | Say so in the module 03 or 04 intro, so readers coming from Sedra & Smith are not surprised. |
| s-07 | Plan | §2 A7 | Several findings here (m-11, M-11, M-12) could be caught by a script. | Add to A7: unknown widget props, glyph coverage of instrument strings, axe on every route, and a contrast-table regeneration script fed from `_pixel.scss`. |
| s-08 | References | §2 A5 | EN and ES lessons may cite different editions. Spanish editions exist for Boylestad, Floyd, Malvino, Sedra & Smith and Franco (see BIBLIOGRAPHY). | Let `bibliography.yaml` entries carry an `es:` alternate edition, and render the ES edition on ES pages. |

---

## 4. Per-module readiness matrix

✅ = ready, ⚠️ = needs work before writing, ❌ = blocked.

| Module | Outline ok? | Instruments ok? | Dependencies ok? | References available? | Notes |
|---|---|---|---|---|---|
| 00 Fundamentals | ⚠️ | ✅ | ✅ | ✅ | Add Kirchhoff (M-03), move the multimeter here (M-05), thermal resistance into 00-04 (M-06). Fix lesson 02 errors (M-01, M-02). |
| 01 Passives | ✅ | ⚠️ | ⚠️ | ✅ | `cap-charge` fails the one-question rule (m-02). Inductor saturation and ESR come ahead of 02 (M-06). Sources: Maxim/ADI 5527, IEC 60063, Würth. |
| 02 Time and frequency | ⚠️ | ✅ | ⚠️ | ✅ | Add an AC/RMS/dB lesson (M-04) and scope basics first (M-05). Needs A2, A3 and the τ glyph decision (M-11). |
| 03 Semiconductors | ✅ | ⚠️ | ⚠️ | ✅ | `zener-clamp` brief missing. 03-06 thermal dependency (M-06). β glyph (M-11). Source: TI SLUA618. |
| 04 Analog ICs | ✅ | ✅ | ✅ | ✅ | Needs the op-amp symbol (A1) and the Bode plot (A2). Pull-up note (s-05). Sources: Franco, Jung, Carter & Mancini, NE555. |
| 05 Power | ✅ | ⚠️ | ⚠️ | ✅ | `boost` and `inrush` briefs missing. Safety policy (M-08). Overlaps (m-03). θJA glyph (M-11). Sources: Erickson & Maksimović, SLVA477/372, SPRA953. |
| 06 Digital | ✅ | ✅ | ✅ | ✅ | Needs A4. Sources: AN10441, SLVA689, Ganssle, MT-002, ATmega328P datasheet. |
| 07 Buses and instruments | ⚠️ | ⚠️ | ✅ | ✅ | The two instrument lessons should move (M-05). `burden-voltage` brief missing. Sources: UM10204, Analog Dialogue SPI, Tektronix XYZs, Fluke safety. |
| 08 Sound | ✅ | ⚠️ | ✅ | ✅ | `electret-bias` and `ground-loop` briefs missing. Class-D realism (m-07). Audio level cap (M-09). Sources: Self, SLOA119, Jensen AN-004. |
| 09 Motors | ⚠️ | ⚠️ | ⚠️ | ⚠️ | Swap 09-02 and 09-03 (m-03). `relay-driver` brief missing. Safety for mains relays (M-08). Only one dedicated source verified (Hughes & Drury), plus SLUA618 and the general texts. Optocoupler and stepper notes are unverified. |
| 10 Sensors | ✅ | ✅ | ✅ | ✅ | β glyph (M-11). Sources: Kitchin & Counts, TI SLAY054, Steinhart & Hart. A strain-gauge note is unverified. |
| 11 PCB | ✅ | ⚠️ | ❌ | ✅ | Blocked on the reference board (M-07). `stackup` is weak (m-02). IPC-2152 licensing (m-06). Sources: Bogatin, Ott, IPC-2152/2221B, Wadell, Gerber spec, KiCad docs. |

---

## 5. Design review: pixel-art skin

### 5.1 What was verified, and how

| Requirement | Result | Evidence |
|---|---|---|
| `pnpm build` | ✅ Passes, 33 routes, no budget warnings | Build log: `styles.css` 9.86 kB / 2.47 kB, `main.js` 304.37 kB |
| CLAUDE.md Angular rules | ✅ | No `standalone: true`, no explicit `OnPush`, no `@HostBinding`/`@HostListener` (`host: { class: 'pix' }` is used), no `ngClass`/`ngStyle`, `input()`/`model()`/`computed()`/`linkedSignal()` throughout, native control flow |
| Lesson prose untouched | ✅ | The diff touches no file under `content/`, `lesson-body.ts`, `app.*` or `pages/`. The skin is scoped to `.pix`. |
| Contrast table | ✅ 38/38 pairs reproduced exactly | Recomputed from `_pixel.scss` hex values. Tightest text pair: 4.65 (`#8a3f12` on `#c4d1a8`). Tightest non-text pair: 3.61 (fader fill vs slot). |
| axe inside `.pix` | ✅ 0 violations | 6 lesson routes × light / system-dark / explicit-dark. All reported violations are outside the instruments (M-12). |
| Keyboard | ✅ | Tab order per control is text box, then slider, then the next control. A 2 px square focus ring (`rgb(255,176,92)` in dark) is on every stop. Arrow keys move sliders (Vout 4.5 V → 3.46 V). Typing "4.7k" + Enter commits. Space toggles the load. Arrow keys move between radio keys. The ring is drawn on the `<label>` via `:has(input:focus-visible)`. |
| Worked example reproducible | ✅ | 9 V, R1 10 kΩ, R2 4.7 kΩ, load 10 kΩ gives Output 2.18 V, Unloaded 2.88 V, Error −24.2 %, as the lesson states |
| 375 px | ✅ | `scrollWidth == clientWidth` on all 6 lessons in both themes, and with the divider's load control open. No `.pix` element extends past the viewport. Every control is at least 44 px tall. |
| Reduced motion | ✅ | `.flow` `animation-name: none`. Grille and dither removed. |
| `prefers-contrast: more` | ✅ | `--pix-muted` resolves to `--pix-ink`, and `--pix-lcd-muted` to `--pix-lcd-ink`, in dark too (the specificity trick in `_pixel.scss:327-329` works) |
| `forced-colors: active` | ✅ (see s-01) | Real borders return. Native range. The selected key gets a `Highlight` outline. Readout glyphs survive. |
| Three theme states | ✅ | The light, system-dark and explicit-dark token sets match the prose pattern (`_pixel.scss:111-144`). axe and screenshots agree. |
| Firefox / WebKit | ✅ render | Fonts load (`document.fonts.check('20px VT323')`), the fader is styled (`appearance: none`, 44 px), no overflow at 375 px. Screenshots match Chromium. |
| `font-size-adjust: 0.4` | ✅ correct | VT323's measured `sxHeight` is 400/1000, so the rule is a no-op for VT323 and only rescales the fallback, as intended |

### 5.2 Token system

The token system is consistent:
- one unit, `--px`, set to 2 or 3 px at a breakpoint;
- palettes built in mixins;
- composites declared once on `.pix`, so they re-resolve per theme and
  breakpoint;
- widgets read only `--pix-*`, `--px` and `--pix-font`. Each widget now
  carries under 20 lines of local CSS.

The schematic falls back to prose tokens outside a panel
(`var(--pix-screen-ink, var(--ink))`), which keeps the library reusable.

One gap: `--pix-page` is declared "reference only" and never read. Either
delete it or use it in the contrast script (s-07).

### 5.3 Further pairs checked (not in the design doc)

| Pair | Ratio | Status |
|---|---|---|
| Light accent text on LCD inner shade (`#8a3f12`/`#b0bf93`) | 3.83 | Not a live pair: readout padding (4–5 u) is wider than the 3 u shade. Keep it that way, and do not left-align text in `.control__entry`. |
| Light muted on LCD shade | 4.63 | As above |
| Dimmed schematic text (opacity 0.28), both themes | 1.53–2.12 | Unused today. See m-16. |
| Light LCD slot vs case (`#c4d1a8`/`#e3dfcf`) | 1.21 | Fine: the slot has a `--pix-edge` outline at 11.90 |
| Prose caption, dark `--faint` | 4.20 | Fails. See M-12. |

### 5.4 The empty screen (orchestrator's question)

Confirmed and measured (M-10). The cause is structural, not a sizing
constant. In the two-column grid the figure cell takes the height of the
controls column, which grows with each control (four controls plus a switch
on the divider). The SVG is limited by the width of a 391 px column, so
making it taller would not enlarge it.

Of the two fixes, `align-self: start` plus `position: sticky` is the smaller
change. It also helps pedagogically: the drawing stays in view while the
reader drags the lower controls.

### 5.5 Font

VT323 is a good choice for module 00. It is monospaced (digits are 0.4 em),
has Ω and µ, and covers the Spanish accents. The design doc's comparison
table is accurate as far as it goes, but the coverage claim is too broad
(M-11).

---

## 6. Checklist template for workflow step 8

Copy this block into the module's section below and tick it during review.
A box may be left unticked only with a linked finding.

```markdown
### Module NN: <title>. Review checklist

Reviewer: ____  Date: ____  Commit: ____

**Plan and pedagogy**
- [ ] Every lesson depends only on earlier lessons (list any forward references and confirm each is a pointer, not a prerequisite)
- [ ] Every promise in `_module.md` summary is covered by a lesson
- [ ] No lesson over ~15 min; each has a single stated takeaway
- [ ] Every instrument passes ARCHITECTURE §6: write its one question here → ____

**Technical accuracy**
- [ ] Every number and worked example recomputed by hand (show the arithmetic in the review note)
- [ ] Prose numbers match the instrument at displayed precision (typed in, both languages)
- [ ] Units, SI prefixes and sign conventions consistent; locale decimals in ES (`4,5 V`)
- [ ] Safety callout present wherever mains, >50 V, stored energy, batteries or meters-on-mains appear

**Content parity**
- [ ] EN and ES make the same claims with the same strength ("under" vs "around", hedges like "typically")
- [ ] Same widgets, same directive props, same callouts in both languages
- [ ] `pnpm content` cross-check passes

**References**
- [ ] ≥ 2 `references:` per lesson, all ids resolve in `bibliography.yaml`
- [ ] Every rule of thumb, standard figure and datasheet number traceable to a cited source
- [ ] ES lessons cite the Spanish edition where one exists

**Accessibility (instrument)**
- [ ] axe: 0 violations on the lesson route in all four theme states (light, system-dark, explicit dark, explicit light on a dark OS; `tools/axe-check.mjs`)
- [ ] Keyboard-only: every control reachable and operable; visible focus on every stop; focus never lost to `<body>` (e.g. when a button disables)
- [ ] 375 px: no horizontal scroll; tap targets ≥ 44 px; schematic labels legible
- [ ] Tone changes have a non-colour cue; new colours added to both mixins with ratios in DESIGN-PIXEL-ART.md
- [ ] Reduced motion, `prefers-contrast: more` and `forced-colors` checked
- [ ] Traces/audio (A2–A4): text equivalent present; audio muted by default, level-capped, mirrored visually
- [ ] Every instrument string renders within the instrument font stack (VT323 → JetBrains Mono → Iosevka Charon Mono; Ω always comes from JetBrains Mono) and never reaches IBM Plex Mono or a system font (glyph check)

**Design and code**
- [ ] Uses `app-panel` / `app-control` / `app-readout` / `sch-*` / kit classes; no inline symbols; widget CSS reads only `--pix-*` and `--px`
- [ ] Drawing fills its screen (no large empty glass); labels do not collide
- [ ] Arithmetic in a pure function with a spec; `ng test` green
- [ ] CLAUDE.md Angular rules (no `standalone: true`, `OnPush`, `@HostBinding`, `ngClass`, `any`)
- [ ] `pnpm build` passes; route count as expected; sitemap and hreflang include the new lessons; prev/next chain intact

**Findings:** link each unticked box to an entry in the findings table.
```

---

## 7. Module checklists

*(Each module adds its ticked copy of §6 here when it reaches step 8.)*

### Module 00: Fundamentals. Review checklist

Reviewer: 00-07 verification agent  Date: 2026-10-30  Commit: `b9e525d` (branch `content/00-07-real-sources`, plus the uncommitted fixes in the 00-07 section above)

Evidence for 00-01 to 00-06 is in their own verification sections below
(and REVIEW §0 for 00-01 to 00-03); 00-07's is in the section at the top. The
course-wide items (build, axe, glyphs, contrast) were re-run on this commit.

**Plan and pedagogy**
- [x] Every lesson depends only on earlier lessons (forward references are pointers only: 00-03 → "full in 00-07" output impedance, 00-05 → lesson 07's battery resistance, 00-06 → lesson 07's heat inside the battery, 00-07 → module 01 tolerance, module 02 alternating current, module 08 headphone output; each is kept or is a one-line pointer)
- [x] Every promise in `_module.md` summary is covered by a lesson (Ohm's law, series and parallel, the divider, Kirchhoff, the multimeter, power and heat, real sources and Thévenin: 00-01 to 00-07)
- [x] No lesson over ~15 min; each has a single stated takeaway (00-07 is 17 min, a maintainer-approved exception recorded in `docs/briefs/thevenin.md` D-23; every other lesson ≤ 15)
- [x] Every instrument passes ARCHITECTURE §6: `ohm-law` (what current flows?), `resistor-network` (what is the combined resistance?), `divider` (what does a load do to the output?), `kirchhoff` (do currents and voltages balance?), `meter-loading` (what does the meter do to the reading?), `power-dissipation` (how hot does the resistor get?), `thevenin` (why does a battery's voltage drop under load, and how much power can it give?)

**Technical accuracy**
- [x] Every number and worked example recomputed by hand (arithmetic in each lesson's verification section)
- [x] Prose numbers match the instrument at displayed precision (typed in, both languages, each lesson's behaviour test)
- [x] Units, SI prefixes and sign conventions consistent; locale decimals in ES (`4,5 V`)
- [x] Safety callout present wherever mains, >50 V, stored energy, batteries or meters-on-mains appear (00-04 alkaline/Li-ion, 00-05 meter categories and current jack, 00-06 burns and smoke, 00-07 shorts, Li-ion and coin cells)

**Content parity**
- [x] EN and ES make the same claims with the same strength
- [x] Same widgets, same directive props, same callouts in both languages
- [x] `pnpm content` cross-check passes (7 lessons × 2)

**References**
- [x] ≥ 2 `references:` per lesson, all ids resolve in `bibliography.yaml`
- [x] Every rule of thumb, standard figure and datasheet number traceable to a cited source (the 50 % efficiency at maximum power is derived in 00-07, not cited, per BIBLIOGRAPHY §8)
- [x] ES lessons cite the Spanish edition where one exists (`openstax-fisica-u2-es`, `hyperphysics-es` cited in both languages)

**Accessibility (instrument)**
- [x] axe: 0 violations on every route in all four theme states (41 routes, 164 pages)
- [x] Keyboard-only: every control reachable and operable; visible focus; focus never lost to `<body>`
- [x] 375 px: no horizontal scroll; tap targets ≥ 44 px; schematic labels legible (00-07 also at 320 px)
- [x] Tone changes have a non-colour cue (readout tone glyphs; hot = thicker stroke; plot markers hollow vs filled); no new colour in 00-07
- [x] Reduced motion, `prefers-contrast: more` and `forced-colors` checked (00-07: flow stops, contrast tokens apply, plot turns `CanvasText` with shapes intact)
- [x] Traces/audio (A2–A4): not used in module 00; 00-07's static plot has a spoken text equivalent
- [x] Every instrument string renders within the instrument font stack (glyph check: 1278 strings)

**Design and code**
- [x] Uses `app-panel` / `app-control` / `app-readout` / `app-curve` / `sch-*` / kit classes; no inline symbols; widget CSS reads only `--pix-*` and `--px`
- [x] Drawing fills its screen; labels do not collide (00-07 S-4 and S-8 are edge-case Suggestions)
- [x] Arithmetic in a pure function with a spec; `ng test` green (198)
- [x] CLAUDE.md Angular rules (no `standalone: true`, `OnPush`, `@HostBinding`, `ngClass`, `any`)
- [x] `pnpm build` passes; 41 routes; sitemap and hreflang include the new lessons; prev/next chain intact

**Findings:** none open at Minor or above; 00-07's Suggestions S-1 to S-8 are in its section.
