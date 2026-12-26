# SQB Design Map

> **What this is.** A page-by-page map of every screen in the SQB web app: what
> renders it, which stylesheets it pulls in, what its layout contract is, and
> which known design defects live on it. Written to be the first file a new
> session reads before touching any UI.
>
> **Companion files**
> - `docs/DESIGN_AUDIT_2026-08-25.md` — the defect register: what was wrong, what was changed, how each fix was verified.
> - `docs/CSS_MAP.md` — deep-dive on cross-stylesheet class collisions and the fixes already applied.
> - `docs/DARK_MODE_PLAN.md` — the dark theme: how it works, the page-by-page status, what still needs a person's eye. Screenshots of every page in both themes: `docs/dark-mode-screenshots/`.
> - `docs/DESIGN_UNIFICATION_SUMMARY.md` — **historical only** (so marked at the top of the file). Describes a retired palette (`#01b3d9`); do not take colour values from it.
>
> **Last verified:** 2026-08-25, against `main` @ `0af01c1`, dev server on `:5188`.
> Public routes were measured live in-browser; authed and admin routes were audited
> statically (their API is backed by a hosted production database that this audit
> deliberately did not touch).
>
> **Dark mode re-check, 2026-10-30, against `main` @ `46a47d7`** (read from the code, not
> re-measured in a browser): the **Themes** section below, the admin theme tokens in §2.4
> and the theme toggle in §2.5. Page blocks in §2 that were measured on 2026-08-25 describe
> the light theme; for how each page looks in dark and what still needs a person's eye, see
> `docs/DARK_MODE_PLAN.md`.
>
> **All 22 audit items are fixed.** The per-page **Defects** lines in §2 now read
> as history rather than as an open list — they are kept because they say what
> each page's failure mode *was*, which is the fastest way to recognise it coming
> back. See `DESIGN_AUDIT_2026-08-25.md` for what each item was and how it was
> verified.

---

## 1. How styling works here

Plain global CSS. One stylesheet per component, imported from its `.jsx`
(`import './Foo.css'`). No CSS Modules, no Tailwind, no preprocessor —
`package.json` carries zero styling dependencies.

Three consequences of that. They caused most of the defects in the audit
register, so each one now names the guard rail that keeps it from recurring:

1. **Stylesheets never unload.** Vite injects a component's CSS when its chunk
   first loads and leaves it in the document for the rest of the SPA session.
   Two files defining the same class name resolve by *document order*, which is
   *chunk load order* — so the winner can differ depending on what the user
   clicked first.
   **Mitigation now in place:** `QuizHistory.css` and `FinalExams.css` are scoped
   to their component roots, all ten admin stylesheets to `.admin-page-wrapper`,
   and the `.question-*` family to the page root that renders it. Cross-file
   collisions went from 113 to 29. *Keep new rules inside that scheme.*
2. **`@keyframes` names are a flat global namespace with no specificity.** The
   last-declared definition of a name wins for every element using it, app-wide.
   **Every keyframe is now prefixed with its owner** (`nav-`, `login-`, `qs-`,
   `fe-`, `qh-`, `an-`, `congrats-`, `sug-`), no name is defined twice, and no
   file references another file's keyframe. Grep the name before adding one.
3. **Page-scoped design tokens exist.** `.landing-body`, `.login-body` and
   `.quiz-selection` each locally redefine `--card`, `--text`, `--border`,
   `--shadow`. An unresolvable `var()` makes the whole declaration `unset` at
   computed-value time — that is *no border*, not a default border.
   **`index.css` now defines global defaults** for those names, so a page-scoped
   copy is a refinement rather than a load-bearing requirement.

### Token source of truth — `src/index.css`

| Group | Tokens | Adoption |
|---|---|---|
| Motion | `--transition-props` (the 9 properties a hover/focus state changes), `--transition-fast/normal/slow`, and one global `prefers-reduced-motion` block | Good — `transition: all` is gone (was 93 uses) |
| App bar | `--navbar-h` (72 / 64 / 56 / 52 by breakpoint) | Drives `.navbar`, `.navbar-left` and `.page-with-navbar` together |
| Colour | `--primary-color` `#2563eb`, `--primary-dark` `#1d4ed8`, `--primary-light` / `--accent-light` `#3b82f6`, `--secondary-color` `#16a34a`, `--secondary-dark` `#166534`, `--accent` → `--primary-color` | Every colour that changes between themes reads a token (2026-10, see **Themes** below). What stays literal is deliberate: saturated brand fills, the white text on them, dark scrims, and `var()` fallbacks |
| Text | `--text-dark` `#0f1e3d`, `--text-medium` `#475569`, `--text-light` / `--muted` `#5b6779` | Good — retoned for AA on `--bg`; 201 hardcoded colours now read the tokens |
| Surface | `--bg` `#eef2fb`, `--surface` `#ffffff`, `--surface-2` `#f5f8fd`, `--surface-tint` `#e1eafb`, plus global `--card` / `--text` / `--border` / `--shadow` / `--glass` defaults | Good |
| Elevation | `--shadow-sm/md/lg` (max `rgba(15,23,42,0.16)`) | Good — all 29 black-alpha shadows re-inked to slate |
| Radius | `--radius-sm` 8 / `md` 12 / `lg` 16 / `xl` 24 | Partial |
| Type scale | `--text-xs` … `--text-5xl`, responsive at 768 / 480 | Good |
| Spacing | `--space-1` … `--space-20` | Good |
| Containers | `--container-card` 480 / `-form` 620 / `-page` 860 / `-wide` 1100 | 19 uses. *(A media feature cannot take a custom property, so `@media` widths stay literal.)* |
| Accuracy ramp | `--accuracy-high/mid/low` (+ `-bg`) | 12 uses; the pale dark-theme greens/reds they were meant to replace are gone |
| Z-index | `--z-navbar` 1030, `--z-modal-backdrop` 1040, `--z-modal` 1050, `--z-banner` 1080 | Good — every app-level overlay takes a token; zero raw values |
| Focus | `--focus-ring`, plus a global `:focus-visible` fallback | Good |
| Direction | `--dir-sign` (1 / -1 under `[dir=rtl]`) | Barely used — logical properties cover almost every case; see §3 |

### Themes — light (default) and dark

**Light is the default and the reference design.** Dark is a second, opt-in
theme (2026-10, owner-approved exception to the old light-only rule, after a
paying user asked for it). Light must keep rendering exactly as designed;
dark is derived from it through tokens.

- **Switch.** `<html data-theme="light|dark">`. A tiny inline script in
  `index.html` sets it from `localStorage["sqb_theme"]` before the first paint
  (no flash); `src/theme/ThemeContext.jsx` keeps it in step. Stored values:
  `light` / `dark` / `system` (follow the device); anything else reads as
  light. `color-scheme` follows the theme so native controls and scrollbars
  match, and the browser-chrome colour (`theme-color`) switches with it
  (`THEME_COLORS` in `theme/theme.js`). **The toggle is a sun/moon button in the
  top bar**, placed next to the language switch: in the app `Navbar`
  (`.navbar-theme-toggle`, just before `LanguageToggle`), in the landing topbar
  (the landing page has no `Navbar`) and in the admin navbar
  (`.admin-theme-toggle`). `/account` has the full Light / Dark / Follow device
  choice (`ThemeChoice`). Every other page renders inside `Layout`, so it has the
  navbar toggle too (login and sign-up included). Labels are in
  `i18n/common.js` (ar/en).
- **Files.** `src/theme/theme.js` (storage key `sqb_theme`, values, default
  `light`; `index.html` carries a copy of its read/resolve logic, keep the two
  in step), `ThemeContext.jsx` + `useTheme.js` (state, follows the device
  when the choice is `system`), `ThemeToggle.jsx/.css` (the button and
  `ThemeChoice`), `palette.css` (generated), with `theme.test.js` and
  `palette.test.js` beside them.
- **Semantic tokens** (`--surface`, `--surface-2`, `--bg`, `--text-dark`,
  `--text-medium`, `--text-light`, `--border-color`, shadows, accuracy ramp,
  focus ring) have a hand-picked dark set in `index.css` under
  `:root[data-theme="dark"]`. Every dark text token clears WCAG AA on every
  dark panel token.
- **Brand fills stay put.** `--primary-color` and friends keep their values in
  dark (white on `#2563eb` is 5.2:1 on either page). Text that uses a brand or
  status colour reads `var(--X-ink, var(--X))`: the `-ink` twin exists only in
  dark, so light resolves to exactly what it always did.
- **The generated layer** `src/theme/palette.css` (from
  `scripts/theme/convert-css.mjs`) holds one token per one-off colour that
  changes in dark. Its names carry the light value (`--bg-dbeafe` *is*
  `#dbeafe` in light, enforced by `src/theme/palette.test.js`); the dark value
  comes from the colour's role (background / text / border / shadow / SVG
  shape). **Do not add to it by hand** — new code uses the semantic tokens.
- **Page-scoped token sets** (`.landing-body`, `.login-body`) carry their own
  dark values next to their light ones.
- **Light islands.** Things drawn for a white page keep their own colours on a
  white/near-white backing in dark instead of being recoloured: the diagrams
  and figures inside the summary decks (`.deck-fig svg`, `.deck-img` in
  `Summaries.css`), the Moyasar card form (`.mysr-host`, third-party markup,
  not themeable) and the National Day / Golden Months offer cards (`.nd-card`,
  `.gm-card`). An island re-pins the semantic text tokens to their light values
  in its own `:root[data-theme="dark"] .x` block, so global rules inside it
  (`p { color: var(--text-medium) }`) still read as in light.
  `.theme-light-backing` in `index.css` is the generic helper for new ones (no
  component uses it yet).
- **Charts.** recharts draws axes, grid and neutral bars as SVG attributes;
  their dark twins are CSS rules in `ADD/ui/ui.css`. Tooltips are inline styles
  and take the tokens directly.
- **Rules that hold in both themes:** panels stay opaque (no glass, no blur on
  a panel); animations are finite; one shared Spinner; quiz answer states
  carry an icon or text and never rely on colour alone (✓ correct, ✗ wrong,
  bold + border for the chosen answer); no hardcoded text direction; every
  new label has an Arabic and an English version.

### Typography & direction

- Latin: **Inter** (self-hosted via `@fontsource`, weights 400–900).
- Arabic: **Cairo**, swapped in by `html[lang="ar"] { --font-family-primary: … }`.
- Arabic body line-height is raised to 1.85 (vs 1.6 Latin).
- `dir` is driven by `LanguageProvider` on `<html>`. **Arabic / RTL is the default.**
- The admin section pins LTR via `AdminShell` regardless of site language.

### Breakpoints

The standard scale is **480 / 768 / 1024**. Those three carry 70 of the app's
media queries and are what the navbar, the type scale and `--navbar-h` switch on.
Use them unless a component has a real reason not to.

The other widths in use (380, 400, 520, 560, 600, 680, 720, 800, 860, 880, 900,
1050, 1200, 1400) are component-specific reflow points — the width at which that
one card, table or grid actually runs out of room, and several are legitimate.
The full list and the reasoning sit in `index.css` above the responsive section.
A `min-width: 640px` / `max-width: 639px` pair is **not** drift; that is how you
write two mutually exclusive ranges.

### Shell

`Layout.jsx` wraps every route **except** `/` (landing has its own shell).

```
.page-with-navbar          padding-top = navbar height; min-height:100vh; flex column
├── <Navbar/>              position:fixed; z-index:1030
├── {page}                 flex:1
└── <Footer/>              margin-top:auto   (skipped when hideFooter)
```

All three derive from **one token**, `--navbar-h`, set per breakpoint in
`index.css`:

```css
.navbar          { min-height: var(--navbar-h) }
.navbar-left     { height:     var(--navbar-h) }
.page-with-navbar{ padding-top: calc(var(--navbar-h) + 1px) }  /* +1 = border-bottom */
```

Change the token, never the three rules.

| Viewport | `--navbar-h` | Rendered height | `padding-top` | Overlap |
|---|---|---|---|---|
| default | 72px | 73px | 73px | **0** |
| <= 768px | 64px | 65px | 65px | **0** |
| <= 480px | 56px | 57px | 57px | **0** |
| <= 360px | 52px | 53px | 53px | **0** |
| <= 768 landscape | 56px | 57px | 57px | **0** |

`hideFooter` routes: `/login`, `/signup`, `/signup/:token`, `/join/:token`,
`/subscribe`, `/payment/callback`.

---

## 2. Page inventory

Legend — **Tier:** `pub` public · `auth` signed-in · `admin` admin-only.
CSS is listed in load order. `+shell` = `index.css` + `Navbar.css` + `Footer.css` always present.

### 2.1 Marketing & entry

#### `/` — Landing

- **Tier** pub · **Component** `landing/Landing.jsx` (eager, LCP route) via `App.jsx`
- **CSS** `Landing.css` · `Footer.css` · the offer stylesheets (campaigns, see below). Sections are `lx-`, the sample lesson is `ld-`, the three little product pictures are `hv-` (`LandingVisuals.jsx`, which also holds the heart trace, the pointer tilt, the count-up numbers and the topic marquee). `Landing.css` is always loaded and still owns the shared `.btn`, `.pill` and `.section-head` rules other pages use.
- **Shell** its own — *not* `Layout`. Own topbar + `<Footer/>` in a `min-height:100vh` flex column.
- **Colour** (second redesign, 26 Dec 2026) a cobalt hero and closing band (`--lx-cobalt`, on ECG-paper lines), navy = videos, marker yellow = the exam's own words, green / red = right / wrong only, and one colour per exam (`[data-exam]` sets `--ex` / `--ex2`). Root tokens on `.landing-body`, with dark values. The topbar is sticky (`top: 0`, `--z-navbar`). **Motion is finite or moved by the reader** (entrance, count-up, clue marking, scroll-driven marquee); nothing loops, and reduced motion shows the finished state.
- **Sections** hero (headline in three lines, one button, `ExamCountdown`, and `LessonDemo.jsx`: a working sample lesson drawn in code) → live offer, if any → five equal exam cards → `TopicBoard.jsx` (navy: first lesson of every topic is free) → what else is inside (`RecallAnnouncement`, live numbers from `/api/public/stats`) → explanation sample → comparison table → price → Android testers and Telegram → closing band.
- **Numbers** question and summary counts are never typed. Video counts are in `config/videoCounts.js`: change them when a batch is released.
- **Copy** `i18n/copy/landing.js` is also copied into the Android app, which still reads keys the website no longer draws: see the note at the top of that file.
- **Light island** `.ld-slide` keeps its light colours in dark mode: it is a picture of a video.
- **Phone** the fixed start button (`.mobile-cta`) appears only after the hero's own button has scrolled away.
- **Responsive** 768 / 1024. The comparison table becomes blocks under 768.
- **National Day offer (campaign, Sep 2026)** — present only while `GET /api/payment/config` says an offer is live; with no offer, or a failed request, the page is exactly the ordinary page (verified both ways). A slim green `.nd-strip` (`common/NationalDayOffer.jsx`) sits above the topbar and links to `#national-day` (it carries a countdown only once the offer has an end date; until then the pages say "limited time" and show no date), the celebration section (`landing/NationalDaySection.jsx`: gold "96" numeral, three white price cards, a row of Najdi-style triangles along the top edge — deliberately not the flag, shahada or official logo). The strip's height is `--nd-bar-h`, a registered `@property` on `.landing-body` (0 with no offer, 40px with one) that the strip, the topbar's `top` and the hero's `min-height` all read, so the offer easing in after first paint moves the page as one. While the offer is live the price card's line, the group tiers/badge and the comparison table's cost row read the server's numbers instead of the static copy. All figures come from `paymentService.js` `NATIONAL_DAY_OFFER` via `utils/nationalDay.js`; nothing is typed into markup. **To remove after the campaign:** see the note at the top of `i18n/copy/nationalDay.js`. Palette is scoped (`--nd-green #006c35`, `--nd-green-deep #04432a`, `--nd-gold #e7c15a`); every class is `nd-` prefixed; panels are opaque.

#### `/login` · `/forgot-password`

- **Tier** pub (`hideFooter` on `/login`) · **Component** `login/Login.jsx`, `login/ForgotPassword.jsx`
- **CSS** `Login.css` (749) +shell
- **Root** `.login-body` → `.login-wrapper` (max 480px) → `.login-card`
- **Layout** vertically-centred card; `min-height:100%` + `flex:1` (deliberately *not* 100vh — it sits inside `.page-with-navbar`).
- **Own breakpoints** 640 / 400 — out of step with the 768 / 480 site standard.
- **Defects** **`A2` (Terms/error popup renders under the navbar — verified live)**, **`B1` (card is darker than its own background, plus a 0.35-black 80px shadow — verified live)**, `D1` (32px password toggle, 23px links), `D5` (7 keyframes; a 0.4s staggered form entrance delays interaction), `D6` (`.login-card:hover` lifts the whole form 4px)

#### `/signup` · `/signup/:token` · `/join/:token`

- **Tier** pub, `hideFooter` · **Component** `signup/Signup.jsx`
- **CSS** `Login.css` → `Signup.css` (216) · `TrackModal.css` +shell
- **Root** `.login-body` → `.login-wrapper.signup-wide` (600px) → `.login-card.signup-short`
- **Notes** `/signup/:token` = free admin invite; `/join/:token` = purchased group seat. The track picker is a modal (`TrackModal.css`, z 1050 — above the navbar, correct).
- **Defects** `A2`, `B1`, **`D1` (the terms checkbox is 16×16 — the smallest tap target in the app, on a required control)**

#### `/subscribe` · `/payment/callback`

- **Tier** auth, `hideFooter` · **Component** `subscribe/Subscribe.jsx`, `subscribe/PaymentCallback.jsx`
- **CSS** `Login.css` → `Subscribe.css` (427) +shell
- **Root** `.login-body` → `.login-card.subscribe-card`, `max-width: var(--container-card)`
- **Own breakpoints** 640 / 380
- **National Day offer** — a compact green `.nd-banner` (countdown + end date) above the plan tiles while an offer is live; tiles show the offer price with the base price struck; the save note reads "National Day offer". The charged amount is `plan.priceHalalas` from `/config`, which already is the offer price.
- **Defects** `A2`, `B1`

#### `/groups`

- **Tier** pub (dual-mode: price page for guests, seat manager for owners) · **Component** `groups/GroupsPage.jsx`
- **CSS** `Login.css` → `GroupsPage.css` (325) +shell
- **Root** `.groups-page` — **imports `Login.css` but does not use `.login-body`**, so every `Login.css` rule reading `--card` / `--text` / `--border` / `--shadow` is unresolvable here (see **A4**; currently latent, because this page uses its own `groups-*` classes)
- **Container** `var(--container-page, 860px)` · breakpoint 520
- **National Day offer** — the same `.nd-banner` above the plan grid; a plan with a real cut shows its base price struck (`.groups-plan-was`, isolated so RTL digits cannot reorder). A group plan whose cut is under 10% (group_5, 299 → 296) takes the new price with no strike-through, decided server-side. The per-seat comparison is measured against the individual price *today*.
- **Defects** `A4` (latent), `C1` (`.groups-norenew` green at **2.94:1** — the worst contrast measured in the app)

#### `/account`

- **Tier** auth · **Component** `account/AccountPage.jsx` + `quizs/ExamDateCard`, `quizs/StreakCard`, `quizs/GoalCard` (moved here 2026-09, unchanged from their `/quizs` selves)
- **CSS** `Login.css` → `AccountPage.css` (~220) → `quizs/HubCards.css`, `quizs/GoalCard.css` +shell
- **Root** `.account-page` — same `Login.css`-without-`.login-body` situation as `/groups`
- **Container** `var(--container-form, 620px)` · breakpoint 480
- **Sections** Account & subscription (now headed, matching the free-tier card below it) → free-tier meter (if applicable) → Study plan (the three relocated cards) → Actions (Subscribe/Renew, Group, Contact us, Back to quizzes)
- **Defects** `A4` (latent)

### 2.2 Content & legal

#### `/about` · `/privacy` · `/terms` · `/refund-policy`

- **Tier** pub · **Component** `legal/LegalDoc.jsx` wrapper + per-page content
- **CSS** `Legal.css` (201) +shell · **Root** `.legal-page` · **Container** `var(--container-page, 860px)`
- **Structure** bilingual — `.bilingual-ar` (RTL, 1rem, dark) stacked over `.bilingual-en` (LTR, 0.875rem, muted)
- **Defects** `C2` (`.legal-section ul { padding-left }` puts the list indent on the wrong side in RTL; `.contact-*` hardcode `text-align:right`, which reads wrong in English), `D4` (14 `!important`)

#### `/faq`

- **Tier** pub · **Component** `legal/FAQ.jsx` · **CSS** `FAQ.css` (236) +shell
- **Root** `.faq-page` · **Container** `var(--container-wide, 1100px)` · breakpoint 768
- **Defects** `C1` (`.navbar-brand` at 3.62:1), `D1` (`.faq-back` 71×28)

#### `/guides` + 5 article routes

- **Tier** pub · **Component** `guides/GuidesHub.jsx`, `guides/GuideArticle.jsx` + 5 content files
- **CSS** `Guides.css` (156) +shell · **Container** `var(--container-page, 860px)` · breakpoint 768
- **Routes** `/guides/how-to-use-a-question-bank`, `/smle-study-plan`, `/wrong-questions-method`, `/smle-vs-prometric-differences`, `/smle-high-yield-topics`
- **Defects** `B3` (0.3-alpha black card shadow), `D1` (`.guide-cta` 124×29)

#### `/contact`

- **Tier** pub · **Component** `contact/Contact.jsx` · **CSS** `Contact.css` (638) +shell
- **Root** `.contact-container` · **Container** `var(--container-form, 620px)` · breakpoints 768 / 480
- **Notes** carries the clearest comments in the repo about the 100vh-inside-100vh trap — use it as the reference for that pattern.
- **Defects** `C1` (`.info-link` at 4.32:1), `C2` (the select arrow is pinned with `background-position: right` + `padding-right`, so it collides with the text in RTL)

#### `/suggestions`

- **Tier** pub · **Component** `suggestions/Suggestions.jsx` · **CSS** `Suggestions.css` (420) +shell
- **Container** `var(--container-form, 620px)` · breakpoint 600
- **Defects** `C1` (`.category-btn`, `.priority-text` at 4.39:1), `C2` (`.char-counter { text-align:right }`), `D2` (undefined `--priority-color`, fallback-only)

#### `*` — 404

- **Component** `common/NotFound.jsx` · **CSS** `ErrorScreens.css` (151) · **Root** `.errscreen` (shared with `ErrorBoundary`)
- **Defects** `D1` (link row at 26px tall)

### 2.3 Core app (signed-in)

#### `/quizs` — quiz hub

- **Component** `quizs/QUIZS.jsx` + `QuizLauncher`. The exam-date/streak/goal
  cards (`ExamDateCard`, `StreakCard`, `GoalCard`) moved to `/account`
  (2026-09) — they're personal study-plan settings, not part of the hub's own
  job, and duplicated navigation weight right above the panel that matters.
- **CSS** `QUIZS.css` (~920, down from ~1650) · `QuizsHub.css` (hub) ·
  `QuizLauncher.css` (launcher) +shell. `GoalCard.css` / `HubCards.css` no
  longer load here — see `/account`. `QUIZS.css` now holds only what the two
  views share: the `.quiz-selection` root tokens, the bank-empty state and the
  mock-exam modals.
- **Roots** hub: `.quiz-selection.hubx` — defines local `--card`, `--card-hover`, `--text`, `--accent-strong`, `--border`, `--shadow`. Launcher: **`.ql-page`, deliberately outside `.quiz-selection`**. That wrapper used to carry `h1`/`p` element rules (48px headings, 18px body, 2.5rem paragraph margins) which outranked the launcher's own class selectors — the hint line rendered half again too large under 40px of dead space and no `.ql-*` rule could win. Those element rules are deleted; **do not reintroduce bare element selectors under `.quiz-selection`.**
- **Layout** hub sections (greeting + stat rail, study-loop journey, specialty
  ledger, Telegram strip) capped at 1400px; launcher's four full-screen config
  modals (type / source / timer / question-count)
- **2026-09 hub rebuild** the four specialty ring cards became a row ledger.
  The rings drew *accuracy*, which reads as completion — 8 of 765 obstetrics
  questions answered correctly rendered a full "100%" circle. Rows now carry a
  ten-block coverage meter (discrete blocks because real early coverage is ~1%,
  which a continuous bar draws as an invisible sliver), the raw `answered / pool`
  counts, and accuracy as a labelled number that only takes a good/bad colour
  above `MIN_ACCURACY_SAMPLE` answers. "Weakest specialty" likewise needs a real
  sample now; below it the least-covered specialty is suggested instead. The KPI
  tile strip moved onto the header as a stat rail (plus a questions-remaining
  figure), the Telegram CTA moved out of that grid into its own strip, and the
  journey's three per-step colours (green/blue/purple) collapsed to one accent.
- **2026-09** `AchievementBadges.css` (the hub's badge pills) had the same glass recipe as the popup; it is a solid `--surface` chip with `--border-color` now.
- **Breakpoints** 1024 / 800 / 768 / 600 / 480 / 360
- **Defects** ~~`A2` (all four modals sit at z-index 1000)~~ — **resolved**,
  verified 2026-09: modals read `var(--z-modal-backdrop)`. ~~`A3` (`pulse`
  defined twice; `fadeIn` conflicts)~~ — **resolved**, verified 2026-09: this
  file's keyframes are namespaced `qs-*` with no duplicates. `C2`
  (`.section-title { text-align:right }` hardcoded; `.final-quiz-description
  { border-left }`), `D5` (no reduced-motion guard) remain unverified since
  the 2026-08-25 audit.
- **2026-09 launcher rebuild** `?view=custom` was five surfaces for one
  decision — mode panel, source panel, quick-start button, a row of size
  buttons, then three stacked full-screen modals (specialties → count →
  timer). It is a single form now (`.ql-*`, `QuizLauncher.css`): five chip
  rows, all visible and changeable at once, and a footer that states the quiz
  the button will start. Only the mock-exam modal survives, because it is a
  different activity with its own question-count lookup. Source chips carry
  `completedPct` (from `GET /api/track-content-status`) plus a standing note
  that questions don't repeat until a source is finished. Dropping the three
  modals took ~710 lines of now-dead rules out of `QUIZS.css` and 12 dead keys
  out of `quiz.js`'s launcher block.

#### `/quiz/:numQuestions` — quiz runner

- **Component** `Quiz/QUIZ.jsx` + `Question`, `Result`, `QuizComplete`, `Loading`, `ErrorScreen`, `ReportModal`
- **CSS** `QUIZ.css` (925) · `Loading.css` · `ErrorScreen.css` · `ReportModal.css` · `QuizComplete.css` · `ExplanationPanel.css` · `CongratulationsPopup.css` +shell
- **Layout** timer → `.question-card` (white, 18px radius) → `.options` → nav. The stem and options are pinned `direction:ltr` — exam material always reads LTR regardless of site language. **This is intentional; do not "fix" it.**
- **Breakpoints** 768 / 600 / 480 / 360
- **Defects** **`A1` (`.question-card` / `.question-text` are unscoped here and also defined by 4 other stylesheets)**, `A2` (`.unanswered-popup-overlay` at z 1000), `C2` (`.restart-button { margin-left }`), `D5`

#### `/exam` — exam mode (exam-style simulation)

- **Component** `exam/ExamPage.jsx` (state machine in `examEngine.js`, clock in `examClock.js` + `useExamClock.js`, reload restore in `examStorage.js`) with `ExamPick`, `ExamRules`, `ExamRunner`, `ExamNavigator`, `ExamReview`, `ExamBreak`, `ExamResult`, `ExamTools` (calculator + lab-values drawers). Copy `i18n/copy/exam.js` (ar + en).
- **CSS** `exam/exam.css`, everything under `.exm`, classes `exm-` prefixed, no keyframes, tokens only (dark works through them), panels opaque. Overlay layers use `--z-modal` (the runner) and `--z-popover` (drawers).
- **Shell** deliberately **not** `Layout`: the route is `withBoundary('/exam', <RequireAuth>…)`, so there is no app bar and no footer. Pick, rules, break and result screens carry a slim `.exm-top` bar (brand link back to `/quizs`, theme and language toggles). The runner is a fixed full-screen layer (`.exm-run`) above everything, with its own header (part, question N of M, progress, absolute-deadline clock, Finish Part), a numbered navigator (left in LTR, right in RTL; below 768px it is a bottom sheet opened from the footer), the question, and a footer (flag, calculator, lab values, Back/Next).
- **Breakpoints** 767 / 768-1023 (tablet: narrower navigator column) / 480. 768 itself is the tablet layout.
- **Direction** the chrome follows the site language; the stem and the four options are `dir="ltr"` islands (exam material, never translated). Clock digits are always LTR.
- **Not colour alone** answered = filled tile with a tick, unanswered = hollow, flagged = dashed border + flag icon, current = heavy ring; the selected option has a check mark and a filled letter badge.
- **Data** `GET /api/exam/config`, `POST /api/exam/start`, `POST /api/exam/demo/submit` (backend `routes/exam.js`, exam shapes in `backend/config/exams.js`); a paid exam is saved by the existing `POST /final-quiz/submit` with `session_metadata.exam` (part scores, flags used). The history tab in `/analysis` (`FinalExams.jsx`, now headed "Exam history") shows the part scores.
- **Replaced** the launcher's "final quiz" button and its two modals (`QuizLauncher.jsx` now has one "Exam mode" entry to `/exam`). The old `/quiz/:n` final-quiz route, `/final-quiz/*` endpoints and history tables still work for old links; the `final*` copy keys stay because the Android app uses them. The launcher modal rules in `QUIZS.css` (`.custom-source-selector-modal` etc.) are now unused by the launcher and can go in a later cleanup.

#### `/analysis` — the worst-affected page

- **Component** `analysis/Analysis.jsx` composing **5** sub-components: `BreakdownTable`, `QuizHistory`, `FinalExams`, `LastQuizSummary`, `QuestionAttemptsTable`
- **CSS** `Analysis.css` (page layout: head, scorecard, sections, desktop rail, page furniture) + `analysisPanels.css` (every panel, `.ap-*`) +shell. Nothing else.
- **2026-09 report rebuild (current layout).** One report instead of six accordions: a scorecard hero (overall accuracy above the bank-coverage meter it has to be read against, exam countdown and streak beside it, then the "do this next" actions), then five always-open sections — by specialty, by source, activity (figures + quiz history), mock exams, last quiz review — with a sticky section rail on desktop only (≥1024px). Specialty and source rows are one `BreakdownTable` (`.ap-tbl*`) carrying **accuracy (green/amber/red ramp) and coverage (plain blue bar) on one row**, sortable weakest / least covered / name; untouched rows show "not started", never a red 0%. Quiz history and mock exams share one session-list shape (`.ap-sess*`) and one review card (`.ap-review`). Source rows come from the progress endpoint's live bank, so retired collections (October25 etc.) no longer show a permanent 0%.
- **Deleted in the rebuild** `Progress.jsx/.css`, `OverallStats.jsx`, `TopicAnalysisTable.jsx`, `QuizHistory.css`, `FinalExams.css` (~2,000 lines of glassmorphism-era CSS). Also fixed on the way: quiz-history details called a non-existent `/quiz-sessions/:id/details` route (it is `/quiz-sessions/:id`), and the old "readiness" figure read `total_correct_options`, a field the API never returned.
- **History below this line** describes the intermediate 2026-09 drill layout, kept for the reasoning.
- **2026-09 drill rebuild** those four used to render from `analysisShared.css` — the page's dark-glassmorphism era: near-black fills at 4-15% opacity over a backdrop blur, shadows up to `0 25px 80px rgba(15,23,42,.35)`, and label/value pairs drawn as full-width pastel bars. On the opaque white shell that stacked **four nested grey panels around a single number**, and two of the pastel colours were genuinely illegible on a light background (`#fbbf24` labels, `#c4b5fd` values). Each panel also rendered a `.section-header` (1.8rem, centred, gradient underline) repeating the name its own drill toggle already showed, plus a blurb paragraph repeated per card. Now: `TopicAnalysisTable` is a row ledger matching the hub's (per-specialty data is comparison data), `LastQuizSummary` is a figure strip, `QuestionAttemptsTable` keeps cards but opaque, badges are one neutral style, and only accuracy and correct/wrong carry colour.
- **`analysisShared.css` is no longer shared** — `WrongQuestions.jsx` is its only consumer. The page furniture this route still needs (`.button-bar`, `.primary-button`, `.secondary-button`, `.danger-*`, `.reset-modal-*`) moved into `Analysis.css` **scoped under `.an-wrapper`**, because that file still defines its own `.primary-button` for `/wrong-questions` and stylesheets never unload within a session (§1). `/analysis` had been picking those rules up only by accident, through whichever drill sub-component imported the shared file first.
- `analysisShared.css` was deleted outright in the following pass — see `/wrong-questions`, its last consumer.
- **2026-09 glass sweep** the panels still living in `QuizHistory.css`, `Progress.css` and `FinalExams.css` (`.quiz-history-container`, `.session-card`, `.question-card`, `.answers-section`, `.main-progress`, `.breakdown-card`, `.insight-card`) were the same 4%-slate fill over `backdrop-filter: blur()`. They are now opaque `--surface-2` + `--border-color` with no blur and no leftover white inset highlight; `.answer-text` lost its blur, and the black-inked `rgba(0,0,0,.15)` shadows became `--shadow-sm`.
- **Structure** collapsible `.an-drill` sections. A sub-component's CSS loads whether or not its section is expanded.
- **Defects** **`A1` — 49 selectors are defined in 2+ of these three stylesheets, and 44 of them have genuinely different values.** Also `A3` (the `slideDown` collision breaks the navbar's own entrance animation — verified), `B2` (`#4ade80` / `#fca5a5` / `#93c5fd` answer colours), `B4` (`.question-text { max-width:300px; text-align:center }` applied globally), `D4` (32 `!important` in `analysisShared.css`, including `!important` wars across three files' media queries)

#### `/wrong-questions`

- **Component** `analysis/WrongQuestions.jsx` · **CSS** `WrongQuestions.css` (page furniture) + `analysisPanels.css` (the review cards) +shell
- **Root** `.wq-page` · **Container** `var(--container-wide, 1100px)`
- **Notes** the review card is `.ap-review`, the same one `/analysis` renders for its last-quiz review — one review card in the product, not two. Server-side search with a debounce, an abort on superseded queries, and per-specialty facet counts; the logic was always sound and is untouched.
- **2026-09** was the last consumer of `analysisShared.css`. Its 48px centred title under a gradient bar became a page heading; the two stat cards ("total wrong" and "questions loaded" — the second being a pagination detail) became one summary line; the green "load more" lost the success colour it had no business wearing. **`analysisShared.css` is deleted** (1,788 lines).
- **Defects** `A1` / `B2` / `B4` all resolved by the rewrite — the classes they described are gone.

#### `/summaries` · `/summaries/:slug`

- **Component** `summaries/SummariesPage.jsx` + `PathCheckpoint`, `QuestionCard`, `SummaryAnnotation`
- **CSS** `Summaries.css` (1321 — **290 hardcoded hexes, the most in the repo**) +shell
- **Roots** `.summaries-hub` (hub, 1100px) · `.path` (learning-path rail) · `.summary-panel` (full-screen study modal, z 2000)
- **Notes** the best RTL handling in the codebase — uses `border-inline-start`, `unicode-bidi: isolate`, and an explicit `.summaries-hub[dir=rtl]` block. **Use this file as the RTL reference.**
- **Breakpoints** 860 / 768 / 720 / 640 / 639 / 480
- **Defects** `B3` (token adherence), `D3` (6 breakpoints, including the redundant 639/640 pair)

### 2.4 Admin

All admin routes are wrapped by `AdminShell` (pins LTR + English) → `AdminGate` → `AdminLayout`.

- **Shared CSS** `AdminLayout.css` (232) · `Admin.css` (1914) · `ui/ui.css` (125)
- **Shell root** `.admin-page-wrapper` → `.admin-container` (max 1600px); the admin navbar is `z-index: 1000`
- **Theme** driven by five tokens — `--admin-bg`, `--admin-surface`, `--admin-text`, `--admin-border`, `--admin-muted` — defined on `.admin-page-wrapper` in `AdminLayout.css` and mapped onto the global semantic tokens (`--surface-2`, `--surface`, `--text-dark`, `--border-color`, `--text-light`), so the admin section follows light and dark with the rest of the app. 71 uses. (Until 2026-08 they were defined nowhere; see **B5**.) The admin navbar has its own theme toggle (`.admin-theme-toggle`); admin is pinned LTR + English but not light.

| Route | Component | Extra CSS | Notes |
|---|---|---|---|
| `/admin` | `Admin.jsx` | `Admin.css` | hub + suggestion queue |
| `/admin/growth` | `Growth.jsx` | `Growth.css`, `FunnelPanel` | recharts |
| `/admin/behavior` | `Behavior.jsx` | `Behavior.css`, `EngagementPanel.css` | heatmap |
| `/admin/accounting` | `Accounting.jsx` | `Accounting.css` | `.acc-table` scrolls in its own wrapper — correct |
| `/admin/users` | `ADD.jsx` | `add.css` (1408) | biggest admin screen; uses `.form-input` |
| `/admin/questions` | `ADDQ.jsx` | `addq.css` | |
| `/admin/bank` | `Bank.jsx` | `Bank.css` | renders `.question-card` / `.question-text` → **`A1`** |
| `/admin/reports` | `QuestionReports.jsx` | *(none of its own)* | inherits admin shell styling only |
| `/admin/links` | `TempLinks.jsx` | `add.css` | |
| `/admin/email` | `AdminBroadcast.jsx` | `AdminBroadcast.css` | |

Legacy redirects: `/ADD_ACCOUNT`, `/ADDQ`, `/Bank`, `/TEMP_LINKS`, `/question-reports`.

**2026-09** the admin card surfaces (`.stat-card` and its `-large` / `-small` / `-mini` variants, `.admin-section`, `.table-card`, `.recent-section`, `.add-user-form`, `.add-question-container`, Bank's `.question-card`) carried the same glass recipe on a plain `#ffffff` page. They are opaque `--surface-2` + `--border-color` now — near-identical to look at, but no longer see-through and no `blur(20px)` on every card of a long list.

**Admin defects** `A2` (`add.css`'s `.modal-overlay` at z 1000 ties with the admin navbar), `B5` (undefined theme tokens with drifted fallbacks; fixed, see above), `B2` (`#4ade80` status text on pale green)

### 2.5 Global chrome

| Component | CSS | z-index | Notes |
|---|---|---|---|
| `Navbar` | `Navbar.css` (621) | **1030** | fixed; `.user-menu-dropdown` is a local `z-index: 1` (it lives inside the navbar's own stacking context, so a local value is correct — this table previously said 1100/above `--z-modal`, which was stale against the A2 fix already recorded in `DESIGN_AUDIT_2026-08-25.md`). **Signed in, the bar carries no nav links at all** (2026-09): brand, notifications, language, back, user menu — chrome only. Home/Analytics/Study Material/Contact went first as duplicates of the brand link, the hub's journey cards and the footer; Wrong Questions followed once it had a proper home on the hub (`.hubx-review`, which can state how many are waiting). The hamburger is hidden for authed users since there is nothing to open, and `.navbar-center` stays in the DOM as an empty div because `.navbar` is a three-column grid. Signed-out visitors keep the marketing nav — there is no dashboard to carry it for them. The dropdown's "My group" link is conditional on actually owning a group (`GET /api/groups/mine`), fetched once on mount. |
| `ThemeToggle` | `theme/ThemeToggle.css` | — | the sun/moon button in the top bar (app `Navbar`, landing topbar, admin navbar); `ThemeChoice` is the three-way choice on `/account`. See **Themes** |
| `Footer` | `Footer.css` (142) | — | `margin-top:auto`; 1100px cap; breakpoint 640 |
| `CookieConsent` | `CookieConsent.css` | **10000** | mounted at the app root, outside the router |
| `CongratulationsPopup` | `CongratulationsPopup.css` | 1050 (`--z-modal`) | Opens over `QuizLauncher` when a type × source is finished. Solid `--surface` panel on a 0.55-slate scrim, built like `TrackModal`. **Rebuilt 2026-09:** it was a 4%-slate "glass" panel, so the scrim showed straight through it (measured 1.3–2.2:1 on the title, body copy and chips; now ≥ 5.2:1). Every class is `congratulations-`-prefixed — its old generic `.restart-button` / `.type-badge` / `.source-badge` collided with `QUIZ.css`'s result screen and the QuizHistory badges. |
| `InstallPrompt` | `InstallPrompt.css` | 1200 | |
| `TrackModal` | `TrackModal.css` | 1050 | correct — above the navbar |
| `NotificationBell` | `NotificationBell.css` | — | |
| `FreeAllowanceBanner` | `FreeAllowanceBanner.css` | — | injected by `RequireAuth` above every authed page |
| `Spinner` | `Spinner.css` | — | the one canonical spinner |
| `ErrorBoundary` / `NotFound` | `ErrorScreens.css` | — | share `.errscreen` |

**The z-index ladder** (`index.css`) — every `position: fixed` overlay must take
its value from here, never a raw number:

dropdown 1000 · sticky 1020 · navbar/fixed 1030 · modal-backdrop 1040 ·
modal 1050 · popover 1060 · tooltip 1070 · **banner 1080** (app-level banners
mounted outside the router — cookie consent, install prompt — which gate the
whole app and so intentionally outrank an open modal).

Anything needing to sit between two rungs gets a named rung here, not an offset.

---

## 3. Keeping this file current

When you change UI, update the affected page block here in the same commit.
Specifically re-check this file when you:

- add or remove a route in `src/main.jsx` → update §2
- add a stylesheet, or a cross-page `import '…css'` → update that page's **CSS** line
- change `.navbar` / `.navbar-left` height → update the §1 shell table
- add a `z-index` → check it against the §2.5 ladder
- add a `@keyframes` → grep the name first; the namespace is global
- define a token on a page root → note it in the page block, and check §1 (and give it a dark value — see **Themes**)
- add a colour → use a semantic token; check the screen in both themes before committing
- fix an audit item → strike it here **and** in `DESIGN_AUDIT_2026-08-25.md`

And six invariants that are now load-bearing — breaking one silently reopens a
whole class of bug:

- **Scoped stylesheets stay scoped.** `QuizHistory.css`, `FinalExams.css` and
  every file under `components/ADD/` carry a banner saying so. A new rule added
  without the root prefix goes back to competing with the rest of the app.
- **Keyframe names stay prefixed.** `@keyframes` has no specificity; the last
  definition of a name wins everywhere. Grep before naming one.
- **`--navbar-h` is the only place the bar's height is written.** Three rules
  read it. Editing any of them directly reintroduces the drift it replaced.
- **`z-index` comes from the ladder in `index.css`.** A raw number is how six
  modals ended up underneath the navbar.
- **Panels are opaque; `backdrop-filter` is for scrims and app chrome only.** Any
  surface that can sit on a scrim — modal, popup, dropdown — needs a solid
  `--surface` / `--surface-2`. The `rgba(15,23,42,.04)` + `blur()` "glass" panel was a
  mechanical light-theme swap of the dark theme's `rgba(255,255,255,.05)` (`17f451f`):
  on a light page it merely looks washed out, on a scrim it makes the content
  unreadable — the login Terms popup, then the Congratulations popup, the same bug
  twice. Small `.03`–`.08` tints on inputs, chips, hover states and bar tracks are
  fine; it is the *panel* fill plus blur that is banned.
- **Light is the default and must not move; dark goes through tokens.** A
  colour written as a literal is the same in both themes — fine for a
  saturated fill or the white text on it, wrong for a panel, a border or body
  text, which will stay light on the dark page. Use the semantic tokens; if a
  new token is unavoidable, give it a value in the `:root[data-theme="dark"]`
  block too. The quick test: toggle the theme on the screen you changed.
