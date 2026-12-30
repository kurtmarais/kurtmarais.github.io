# Kurt Marais — Academic Site (Jekyll, GitHub Pages)

Static site, GitHub Pages standard build. **No custom Jekyll plugins beyond the
safe-mode allowlist** — this is *why* the posters architecture below looks the
way it does (no generator plugin available to auto-create pages from data).

## Critical gotcha: Font Awesome icons are JS-rendered, not CSS

Icons load via `assets/js/fa-loader.js`, which loads
`assets/libs/fontawesome/icons.min.js`, a subset of **Font Awesome Free
6.7.2** (`all.min.js`) holding only the icons the site uses (~87 KB instead
of 1.5 MB). The icon script scans the page after load and **replaces every
`<i class="fas fa-x">` with an inline `<svg>`**. By the time the page finishes
rendering, the `<i>` tag no longer exists in the DOM.

**Any CSS rule sizing or coloring an icon must target both:**
```scss
.foo i,
.foo svg {
  /* size, color, margin — whatever you're setting */
}
```
Targeting only `i` compiles fine and silently does nothing. This has broken
things twice already. There is no separate `all.min.css` in use — the JS
bundle injects its own base styles.

**Adding an icon needs no extra step** (the owner edits through the GitHub
web UI and must never have to run anything). Two layers handle it:
- `fa-loader.js` checks the page's icon classes against the subset's list;
  if any is missing it loads the full `all.min.js` instead, so a new icon
  always shows (that page is just heavier until the subset catches up).
- `.github/workflows/icon-subset.yml` runs `node tools/fa-subset.js` on every
  push to main that touches templates, data, pages or scripts, and commits
  the regenerated `icons.min.js` and `fa-loader.js` if they changed.
The script scans `_includes`, `_layouts`, `_data`, `_posters`, `_videos`,
`_publications`, `assets/js` and root pages for `fa-<name>`, keeps those
icons (and their aliases, e.g. `fa-home` = `house`) and prints any name it
can't find. Output is deterministic, so a rerun with no icon change commits
nothing. Gap: an icon whose name is only assembled in JS (never written out
as `fa-<name>`) and inserted after load is invisible to both layers; list it
in `EXTRA` in the script. The full `all.min.js` stays in the repo and is
served (it's the fallback); `tools/` is excluded from the build.

**When verifying whether an icon name exists**, check the full bundled file
(`all.min.js`), not assumption or a fresh `npm install` without force-removing any existing
`node_modules/@fortawesome` first — a stale cached version will silently
satisfy an unpinned install and give a false read.

## Page structure, theme and head tags (`_layouts/default.html`, `head.html`)

- Every page has exactly one `<h1>`. Inner-page titles are
  `<h1 class="fw-bold page-title">` (sized 1.2rem by `h1.page-title`, the
  size the old `<h3>` titles had); section headings below stay h3/h4.
  `.page-title-row h1` styles the title row with filters.
- `default.html` wraps `{{ content }}` in `<main id="main-content">`
  (screen readers can jump to it as a landmark). Contact and footer sit
  outside `<main>`. A visible "Skip to content" link was added and then
  removed at the owner's request; don't add one back.
- Theme: **light by default; dark only when the visitor turns it on with
  the toggle, remembered in `localStorage.darkMode`.** The device's
  light/dark setting is deliberately ignored (following it was tried and
  reverted at the owner's request). An inline script at the top of
  `<body>` applies the saved choice before first paint, so a dark choice
  never flashes light, and defines `window.siteSetTheme(on)`, which sets
  `body.dark-mode`, `html` `color-scheme` and the `theme-color` meta
  together. `dark-mode.js` syncs the toggles and saves the choice. Always
  switch the theme through `siteSetTheme`, never by toggling the class
  alone.
- iPhone Safari toolbars (back, forward, share, tabs): Safari colours
  them from the page but didn't re-read the colour after a theme switch
  (only once something else changed, e.g. opening the menu). Three
  measures: `siteSetTheme` also sets `<html>`'s background colour inline
  and replaces the `theme-color` meta tag with a fresh one (instead of
  editing it); after every switch (when the fade finishes, or at once
  without it) `refreshToolbars()` in `dark-mode.js` shows an all but
  invisible full-screen fixed layer in the new page colour for 300ms,
  which makes Safari take the colour again.
- Theme fade: on a toggle, `dark-mode.js` runs `siteSetTheme` inside
  `document.startViewTransition`, so the whole page crossfades in 0.2s
  (`$themeFade`, the knob's speed; THEME FADE in `main.scss`). The used
  toggle's knob (`.theme-knob`, a real span, since a `::before` can't carry
  a `view-transition-name`) is named `theme-knob` for the run so it slides
  over the fade; `html.theme-switching` turns off the knob and track
  transitions so the "after" snapshot is at rest. Transitioning every
  element's colour (`.theme-fade`) was tried first and dropped: text lagged
  behind the backgrounds on long pages. Never on page load; browsers
  without View Transitions and reduced motion switch instantly. With the
  mobile menu open the fade still runs and the menu stays open. The menu's
  blur doesn't show during the fade (the snapshots leave it out); the
  owner accepted that rather than extra steps: a veil that made the menu
  98% opaque for the fade, easing or jumping back afterwards, was built
  and then removed at their request.
- Phone header (<= 767px): sticky at the top, and the same size at the
  top of the page and while scrolling (as on shandrepillay.co.za, the
  owner's reference). The page wrapper (`.page-shell`, the `.col-lg-10
  p-3` div in `default.html`) has no top padding on phones; the header
  carries that 1rem itself as `padding-top`, so the space above the site
  name never changes when it sticks. Don't put top padding back on the
  wrapper there.
- Homepage cards (hero, In the Media, demo teaser) have no drop
  shadows, in either theme (removed at the owner's request: on phones the
  shadow showed beside the sticky header and made the page colour there
  look darker). Don't add card shadows back.
- `head.html` emits `<link rel="canonical">` (page URL without
  `index.html`, also used for `og:url`), `theme-color` and
  `color-scheme: light` (the script switches it to dark with the theme).
- Footer, 768px and up: name left, page links centre, social icons right
  in one row, unless the icons would wrap or the name would break onto two
  lines; then `footer-links.js` adds `.is-stacked` to `.footer-row` and
  name, links and icons each take a centred row, as on phones (measured,
  not a fixed width; re-checked on resize, fonts and load). Currently
  stacked from about 1280px down.
- Source markers: each homepage card (hero, Research focus, demo teaser,
  In the Media, social links) is preceded by an HTML comment naming the
  site and licence and carries `data-source` / `data-author` attributes,
  so a copied card's HTML still says where it came from. Invisible on the
  page; keep them on new homepage cards.
- Footer last row (`.footer-credit`): the Paul Le theme credit on the
  left, "© August 2026 Kurt Marais" on the right (the month the card
  layout went live; the site's first files are from 10 August 2026);
  stacked and centred, credit first, below 768px.
- Footer page links (`_includes/footer.html`) loop over the header's
  `site.data.settings.menu`, so they follow the header's order: Home, then
  each menu page (anchor links like `#contact` skipped; `cv` shown as
  "CV", other names capitalised). Reorder pages in `settings.yml` only.
- Email: `site.email` in `_config.yml` is `maraisk+web@sun.ac.za`, used
  for the Contact block's `mailto:` link and in `llms.txt`; the Contact
  block shows `site.email_display` (`maraisk@sun.ac.za`) as its text (the
  owner wants the plain address visible). The `+web` plus
  address delivers to the normal inbox (tested by the owner) but appears
  only here, so the owner can tell which mail got the address from the
  site (e.g. predatory journals). Never write the plain address into
  templates; use `{{ site.email }}`.
- Engagement thumbnails: resize to 640px wide before committing (see
  `assets/img/README.md`); full-size photos made the Engagements page 9 MB.

## Body text alignment

Near-justified (owner's choice from mockups of ragged, near-justified and
fully justified): prose `main p` stays left-aligned with `hyphens: auto`
and `text-wrap: pretty`, so the right edge is even without stretched word
spacing (full justification left gaps on phones). Excluded, since they
hold names and places: `.cv-entry`, `.eyebrow`, `.publication-byline`,
`.course-role`, `.rfd-key-label`, `ecm-*`; add new label-style
paragraphs to that list. Abstracts (`.abstract-block p`,
`.publication-abstract p`) stay fully justified. Hyphenation relies on
`lang: "en"` in `_config.yml`.

## Research framing (all page copy)

The owner is an **Operations Research lecturer with social-network
interests**, and their research is behavioural operations research (BOR),
which is why it can be seen as overlapping with Computational Social
Science (CSS). Copy must never present them as a computational social
scientist. The Research page intro opens with BOR alone ("My research falls
within behavioural operations research, namely ..."). Deliberately kept as
the owner wants them (rewrites were tried and reverted): the homepage
intro, the whole About "Research interests" paragraph (including "at the
intersection of Operations Research and Computational Social Science" and
"I hope to include more techniques that bridge the domains ..."), the
Research page "Computational methods" section, the Publications
collaboration line and the About network with OR and CSS as equal poles.

## About research network (`assets/js/research-network.js`)

Force-directed SVG: OR and CSS as fixed poles, BOR as a smaller field node,
then techniques and applications. BOR looks the same as the poles (solid,
just smaller); a focus ring and an outlined style were both tried and
dropped by the owner. The selected
node's ties glow: selected = the node being dragged, else the one under the
mouse, else the last one clicked or tapped (`pickedNode`, any pointer). A
click or tap on anything that isn't a node, in the diagram or anywhere else
on the page (a `pointerdown` listener on `document`), clears the pick and
the network returns to normal. The nodes themselves never glow (the owner
prefers neighbours at full strength and the rest faded).
Works for every node, poles included. Lit lines get `.is-lit` (mint, 1.4px)
plus a very subtle `#rn-glow` SVG filter (one blur at stdDeviation 1.2 at
half opacity; the owner asked twice for it subtler) and move to the top of the line
layer. While something is selected, other lines fade to 0.6 and every node
not tied to it (`:not(.is-near)`) fades to 0.4, so the neighbourhood stands
out (chosen over glowing the connected nodes, which lit up most of the
cluster). Each node has an opaque page-coloured `.node-backing` circle under
its `.node-body`, so faded nodes don't let lines show through. Tier colours
target `.node-body`, never a bare `circle` (that also filled the backing). The filter uses `filterUnits="userSpaceOnUse"`, as a
horizontal line's zero-height bounding box would collapse a default filter
region.

## About: Research avenues tree (`_includes/research-avenues.html`)

Section "Research avenues" on the About page. About section order (owner's choice): Biography, Research interests (with the network), Academic position, Research avenues, Collaboration. Content
in `_data/research_avenues.yml` (root label, branches, projects with
`status: current | future`), so the owner edits one data file. Root is
"Current and future research" (not BOR; the owner asked). The intro sentence says the avenues are not exhaustive (the owner keeps the diagram to a coherent profile, so other work exists beyond it). From 1100px an
organogram: root, a bus line, one column per branch (`--rt-cols` = branch
count), a spine with right-angled elbows into each project. Below 1100px
one vertical tree (root top left, elbows into each head, projects
indented). Future projects are dashed and muted, with a Current/Future key
and a visually hidden "(current)"/"(future)" for screen readers. A project
with `open: true` gets an asterisk (`.rt-star`, root colour) and the key
adds "* Open to collaboration" (only when at least one project is open);
screen readers hear ", open to collaboration". All
connectors are CSS borders; each project draws its own spine piece
(`::before` to its elbow, `::after` on to the next) so the spine stops at
the last elbow. Site `ul` rules beat `.rt-projects` on specificity, so the
list rules are scoped `.rt-wrap .rt-projects`. Styles under RESEARCH
AVENUES in `main.scss`, all prefixed `rt-`; the owner liked both layouts.

## Licence (`LICENSE.txt`)

MIT, with two copyright lines: Paul Le (2021), author of the LeNPaul
"academic" Jekyll template the site started from, and Kurt Marais (2026).
Paul Le's line must stay (MIT requires it while any of his code remains;
about 1.4% of the site's lines still match the template, mostly page
scaffolding, as of 2026-11-30). Bootstrap and Font Awesome keep their own
licences.

## Root font-size is scaled

`html { font-size: 85%; }` — 1rem ≈ 13.6px, not 16px. Relevant any time a rem
value seems visually smaller than expected.

## No sideways scrolling on phones/tablets

Pages wrap content in `.col-lg-10 p-3` (13.6px side padding) and use
`.row.g-5`, whose 3rem gutter pulls rows out 20.4px each side, 6.8px past the
screen below 992px. `main.scss` sets `--bs-gutter-x: 2rem` on `.row.g-5`
below 992px so the pull-out equals the padding. Any new wrapper or row type
must be checked for `scrollWidth > clientWidth` at phone and tablet widths.

## Engagement type → icon/label system

Lives in **one place**: `_includes/engagement-type.html` (sets `type_icon`
and `type_label`), with the date part of the meta line in
`_includes/engagement-date.html`. Both the Engagements list
(`_includes/engagement-entry.html`) and `home.html`'s "In the Media" strip
call them with `{% include ... item=item %}` — edit the include, not the
layouts.

Icon and label are assigned **together in one `case` statement**, never two
separate lookups — keeps them from drifting out of sync:
```liquid
{% case item.type %}
  {% when "blog_post" %}{% assign type_icon = "fa-pen-nib" %}{% assign type_label = "Blog post" %}
  {% when "conference" %}{% assign type_icon = "fa-chalkboard-user" %}{% assign type_label = "Conference" %}
  {% when "newspaper" %}{% assign type_icon = "fa-newspaper" %}{% assign type_label = "Newspaper article" %}
  {% when "interview" %}{% assign type_icon = "fa-microphone-lines" %}{% assign type_label = "Interview" %}
  {% when "video" %}{% assign type_icon = "fa-film" %}{% assign type_label = "Video" %}
  {% when "radio" %}{% assign type_icon = "fa-radio" %}{% assign type_label = "Radio" %}
  {% when "podcast" %}{% assign type_icon = "fa-podcast" %}{% assign type_label = "Podcast" %}
  {% when "poster" %}{% assign type_icon = "fa-panorama" %}{% assign type_label = "Poster" %}
  {% when "panel" %}{% assign type_icon = "fa-users-rectangle" %}{% assign type_label = "Panel discussion" %}
  {% when "seminar" %}{% assign type_icon = "fa-walkie-talkie" %}{% assign type_label = "Seminar" %}
{% endcase %}
```
**Fall back to `media_format`** when `type` doesn't match — many entries use
the generic `type: media` with the real distinction living in
`media_format` (`video`/`podcast`/`poster`/`newspaper`/`article`) instead.
Card extras by `media_format`: `video` = play overlay + "Watch video →",
`podcast` = the same play overlay + "Listen to episode →" (overlay bubble
`rgba(32,36,33,0.55)`, lighter so more thumbnail shows), `poster` = "View poster →", else "Read article →".
Set in both `engagement-entry.html` and `home.html`. The homepage "In the Media"
strip only lists `type: media` + `featured: true`, so a podcast meant for the
homepage is `type: media` + `media_format: podcast`, not `type: podcast`.
The strip is sorted newest first by `start_date` (`sort: "start_date",
"first" | reverse`, undated entries last), not file order.
The pill gets an `is-<icon>` class (e.g. `is-fa-podcast`); the podcast
glyph is 0.85rem instead of 0.7rem because its detail blurs at the
smaller size.

Homepage strip only (the Engagements list uses the Publications badges,
see below): icon renders inside `.engagement-type-pill` (icon-only colored pill), with
the type name as **plain text beside it, not inside the pill** — deliberate,
so it doesn't visually collide with keyword badges, which do have text
inside their pill.

Meta line format: `[pill+icon] Type · Venue/Publication · Date`. The pill is
a hanging bullet: `.media-meta` is a flex row and
everything after the pill sits in `<span class="meta-text">`, so wrapped
lines align under the first line's text, not under the pill. The span's top
padding (`(1.5rem - 1.6em) / 2`) centres its first line on the pill.
`engagement-date.html` emits the `·` only if a date exists
(`item.start_date` or `item.date`), so there's no dangling separator.

## Posters: single source of truth is `engagements.yml`, not the `.md` stub

`_posters/*.md` files are **intentionally near-empty** — just:
```yaml
---
layout: poster
---
```
All real content (title, authors, abstract, keywords, `poster_pdf` path,
`pdf_width`/`pdf_height`) lives in the matching `engagements.yml` entry.
`poster.html` looks itself up by URL:
```liquid
{% assign poster_data = site.data.engagements | where: "url", page.url | first %}
```
This was a deliberate refactor — the two-file version (data duplicated in
both the stub and engagements.yml) was rejected as redundant maintenance.

**New poster checklist:**
1. Check/fix the PDF's own metadata Title (PowerPoint/Canva exports often
   leave a generic placeholder like "PptxGenJS Presentation" — this becomes
   the browser tab title when the PDF is opened, independent of anything in
   the HTML).
2. Rasterize and crop a thumbnail from the top of the poster — crop tall
   enough to show real content below the title, not just a tight title-only
   band (thumbnails should have visual **parity** with each other across
   different posters — use a fixed target aspect ratio and let
   `object-fit: cover` handle each source image, rather than a bespoke ratio
   per poster).
3. One full `engagements.yml` entry (`media_format: poster`, `type: poster`,
   plus `poster_pdf`, `pdf_width`, `pdf_height`, `authors`, `abstract`).
4. One two-line stub `.md` file in `_posters/`, filename = desired URL slug.
5. `_config.yml` already has the `posters` collection registered
   (`output: true`, `permalink: /posters/:slug/`).

`poster.html` embeds the PDF with `#navpanes=0` (hides the sidebar, keeps the
toolbar/zoom) sized to that poster's own aspect ratio via inline
`style="aspect-ratio: {{ poster_data.pdf_width }} / {{ poster_data.pdf_height }};"`.

## Video pages: same pattern as posters

`_videos/*.md` are two-line stubs (`layout: video`), filename = slug,
collection `videos` (`permalink: /videos/:slug/`). `_layouts/video.html`
looks up its `engagements.yml` entry by URL and shows title, publication ·
date, `page_text` (Markdown, video page only; falls back to `abstract`,
then `description`; use `page_text`, as an `abstract` also adds the
Abstract toggle to the Engagements card and stretches its thumbnail), keywords, then
the platform's embed iframe from `embed_url`, in a 16:9 frame (inline
`aspect-ratio`; an entry can override the ratio with `embed_width` /
`embed_height`). The frame is full content width on phones and capped at
800px, centred, on wider screens. `loading="lazy"`, and an "Open on `source_name` →" link to
`source_url`. The entry uses `media_format: video` + `url:
"/videos/<slug>/"`, so its card gets the play overlay and "Watch video →".
For LinkedIn, `embed_url` is the `src` from the post's "Embed this post"
code (a `urn:li:ugcPost:` / `share:` ID, not the `activity:` ID in the
post's address).

## Floating awareness button (removed)

A floating "World Mental Health Day 2026 · Watch the video" button (SDG 3
green, top right of every page, 1-31 October 2026) was removed once the
month ended: `_config.yml` `awareness_button`, `_includes/awareness-button.html`,
`assets/js/awareness-button.js` and the `AWARENESS BUTTON` styles are gone.
The WMHD video's engagements entry and its `/videos/` page stay (entry is
`featured: false`, so it's on the Engagements page only). To run a similar
campaign again, restore those files from git history (the commit that
removed them is titled "Remove the World Mental Health Day awareness button").

## Publications list (`/publications/`)

Full notes in `_publications/README.md`. A renamed publication file keeps its
old address working via `redirect_from` (jekyll-redirect-from, in the
`_config.yml` plugins; on the Pages allowlist). Sections by output kind (journal
articles, conference papers, book chapters, under review, datasets, theses),
newest first, no numbering or tiles (both rejected). Markup in
`_includes/publication-entry.html`; panels, citation formats and keyword
clicks in `assets/js/publications-cite.js`; sorting runs within
each `.pub-section-list` and empty sections hide (`publications-filters.js`).
The original Filters (type, sort, search) are the only filter UI (sort
groups by type or year, see "Sort and grouping"); the title
links to the source (`publication_url`, else DOI) in a new tab, not the
item's own page (those pages still exist for Google Scholar, reached via
the sitemap and the homepage); under-review titles aren't links. `status: under-review` /
`revise-resubmit` puts an item in "Under review" (filter value
`under-review`): title, authors and status badge only (no journal,
abstract, Cite or links, on the list or its own page), and no Scholar /
schema.org tags. `status: in-progress` (written but not yet submitted)
works the same way but goes in its own last section, "Work in progress"
(after Theses, filter value `work-in-progress`), with a grey "Work in
progress" badge (`.pub-badge.is-progress`, pen-to-square icon). The
owner chose this as a short-term way to show the pipeline early in their
career (advised against at first; their call). Author line via `_includes/author-line.html` (list, own
page, homepage): always "K Marais, JA Smith, T Ndlovu" (initials, no
full stops, commas only; own name bold when its "Surname, Given" contains
`publication_author`). `authors` is entered once with full names (list,
any of "Kurt Marais" / "Marais, Kurt" / "Marais, K.", or one journal-style
line); `_includes/author-parse.html` turns it into "Surname, Given" names
(`parsed_authors`; handles APA, Vancouver, IEEE/first-last, MLA, particles,
hyphens, "et al."; never reassign a for-loop variable in Liquid, it doesn't
stick). Cite: initials for APA/Harvard/IEEE, full given names for
MLA/Chicago/BibTeX/RIS. No separate display field or verbatim journal line
(both tried and dropped). No citation counts, "New" badges or
publication counts by design. Keywords: a plain italic line under the
venue (`.pub-keywords`, no pills; not shown for under-review items, and no
longer repeated as pills in the list's Abstract panel). Clicking one puts it
in the search box with `data-keyword` set, which makes the filter match that
keyword exactly in `.publication-keywords` (typed searches stay full-text);
clicking it again clears. Journal metric: an outlined "SJR **Q3** · 2025"
badge from `sjr_quartile` / `sjr_year`, entered by hand from scimagojr.com
(best quartile; tooltip says so), none when unset (e.g. journals not in
Scopus). Text sits in one inner `<span>` so the badge's flex gap doesn't
space it out. Replaced the live OpenAlex impact badge and `impact_factor`
(both removed). Open access marking was considered twice and left out
(2026-12-08: an "Open access" / "OA" / lock badge and a "Free version"
link were mocked up; the owner found it more information than the list
needs). Subscription access isn't marked either: it depends on the
reader, not the paper. Don't re-propose without a new reason.

## Homepage margin dots (wide screens, `HOMEPAGE MARGIN DOTS` in `main.scss`)

From 1440px wide only (narrower screens and phones get nothing), the hero,
demo and "In the Media" cards each get a faint, still dot lattice in the
empty space beside them. The page (header, Research focus row, footer) is
83% of the window while the cards stop at 960px, so that space grows with
screen width. Pure CSS: each card's `::before` is as wide as the page
content (`calc(83.3333vw - 2rem)`), centred, `z-index: -1`; a mask hides
the card's own 960px plus a 14px gap and fades the dots from the card edge
outwards (to 12% at the page edge). 22px grid (`$marginDotStep`), 1.3px
dots, mint `rgba(110,164,145,.62)`, dark mode `rgba(154,184,170,.36)`.
All layers share one centre, so dot columns line up across cards. The mask
assumes the cards are exactly 960px wide (true from 1440px); change both
together. The demo card's hover lift creates a stacking context, which is
harmless here because the masked layer is transparent over the card.

Tried and turned down by the owner (don't re-propose without a reason):
capping the page width (they want it full width); network "threads" or
clusters beside the cards; an animated network behind the whole homepage
(read as a busy constellation; if revisited: very slow, 1440/1500px+,
fading out after "In the Media", solid fills behind text sections,
reduced-motion still, lightweight); a dot grid behind every page like a
bullet journal (distracting behind text); full-width colour bands.

## Homepage card text width (`fit-to-title.js`)

The hero intro is capped at the rendered width of the title's longest
wrapped line (measured with a Range over the
title's text, re-run on `document.fonts.ready` and title resize), so text
never runs past the title's right edge. CSS `max-width: 48ch` is only the
no-JS fallback; the script sets an inline `max-width`,
which also overrides the mobile `max-width: none`. Add new title/text pairs
to `PAIRS` in the script. The demo card's description is deliberately not
capped: it runs to the card's right padding (equal to the left).

## In the Media carousel (`media-carousel.js`, homepage)

Thumbnail: 25% of the card width from 768px, stretched to the card's
height (16:9 is only the minimum); below 768px a full-width band at 5:2
(was 3:1; the owner wanted it a little taller).

Touch swipe on `.media-carousel`: fingers/pens only (`pointerType !==
"mouse"`), all widths. A swipe counts at 40px horizontal movement that is
larger than the vertical movement; left = next, right = previous, and it
resets autoplay. `touch-action: pan-y` on `.media-carousel` keeps vertical
page scrolling native. No `setPointerCapture()` (see the social carousel
note below); instead a capture-phase `click` listener swallows the click
for 400ms after a swipe, so a swipe starting on a link doesn't open it.

## Mobile menu panel (`MOBILE MENU PANEL` in `main.scss`)

Chosen by the owner after four rounds of mockups: a frosted side column.
The hamburger opens `#mobile-navigation` as a fixed column from the
header's bottom edge to the bottom of the screen, on the right,
`$menuPanelWidth` (300px) wide or 62% of a phone, square corners in both
themes (owner's choice; a rounded top corner, a 6px corner, a clipped
corner, a long curve and a floating card were mocked up), soft shadow on
its left. The frosting is on the column itself (not a `::before` layer:
when the list scrolls, on a phone on its side, an absolute layer only
covered the first screenful): 90% with a 2px backdrop blur, the same all
the way across, so the column keeps its shape and the page's text shows
faintly through it, links included. Light mode: light grey `#e5e5e2`,
just darker than the beige page, mirroring dark mode (the page's beige
read brighter than the page; deeper beiges, sage grey and mints were
mocked up, the owner chose light grey). Dark mode: the dark page colour
`#202421`; never black or neutral grey there, and never the opposite
theme's colour (a forest panel in light mode / cream in dark mode was
turned down as jarring). A left-to-right fade (see-through to opaque)
and a solid strip at the right edge were also turned down. The page
stays visible beside it under `.mobile-nav-scrim` (it catches the tap
that closes the menu). Dark mode: the scrim is the page colour
`rgba(32,36,33,.3)`, which leaves the background as it is and dims only
the light parts. Light mode: the scrim is clear and the page's content
is dimmed instead, `filter: brightness(.92)` on `.page-shell > main`,
`#contact`, `footer` and `.back-to-top` while the menu is open
(`body:not(.dark-mode):has(.mobile-navigation.open)`), so the beige
background stays exactly the same. Never put the filter on the header or
`.page-shell` (a filter on an ancestor breaks the sticky header and the
menu inside it). Overlays tried in light mode: a beige wash at 35%
greyed the text and hero card, black at 8% darkened the background too,
a green-grey tint changed the page's colour; the
header row sits above it. The page stays
scrollable while the menu is open (a scroll lock was tried and dropped:
the owner wants to move the page). On phones (<= 767px) the column is
`position: absolute` inside the sticky header, `top: calc(100% + 1px)`
(just under the header line), so the two move together, even through
the bounce at a page's top or bottom, and the column never covers the
line. That phone rule must come after the base `.mobile-navigation`
rule in `main.scss`: it once sat before it, the base `position: fixed`
won, and the column drifted against the header on bounce. It reaches the screen's right edge with `right: -var(--menu-right)`
and the screen's bottom with `height: 100dvh - var(--menu-header-h)`.
Wider screens: fixed, `top: var(--menu-top)` (the header's bottom
edge, re-measured on scroll; it rises to the top once the header has
scrolled away). `dark-mode.js` sets all three variables on open, scroll
and resize. The column has `overscroll-behavior: contain`.
`window.siteSetMenu(open)` is the one way to open or close it
(`nav-wrap-detect.js` uses it too).
Links: centred uppercase, muted grey; the current page (`is-current`,
`aria-current`, set in `header.html`: exact match for Home, URL prefix
for the rest) is `$linkColor` (mint in dark mode) and semibold. A rule,
then icon links for social entries with a `menu_label` in
`settings.yml` (the label is the tooltip and `aria-label`; size rules
target both `i` and `svg`). Short screens (`max-height: 500px`) get
tighter spacing; the list scrolls if it still doesn't fit, and opens at
the top each time. The column fades in and its links slide in 24px from the right
(no slide for reduced motion). Never slide the column itself: shifted past
the right edge while closed, it made every phone page wider than the
screen (draggable sideways). Closes on the tint, on Escape (focus back
to the button) and after a link is followed; `nav-wrap-detect.js` still
closes it when the desktop nav returns. Turned down along the way (don't
re-propose): app-like menus (an icon per link, tiles, chevrons, bottom
sheet), full-screen overlays, a centred floating panel, a slim dropdown
under the button, a dot pattern in the panel, a dot under the current
page.

## Social links carousel (`social-carousel.js`, homepage)

Desktop: static row, all cards shown via `flex`. `.social-carousel-viewport`
needs `overflow: visible` on desktop specifically, or the hover-scale effect
gets clipped by the mask/overflow rules mobile needs for its peek effect.

Mobile: infinite-loop carousel via card cloning (2 clones each end), with a
silent (`transition: none`) snap-back on `transitionend` once the real
animated transition crosses into cloned territory.

**Any `pointerdown` → `setPointerCapture()` call must be scoped to mobile
only** (`window.matchMedia("(max-width: 767px)").matches`). Left unscoped,
it silently breaks nested `<a>` links' native click-to-navigate on desktop —
`:hover` still works fine (separate, CSS-only mechanism), which is what
makes this bug confusing to diagnose. Confirmed root cause, not a guess.

`.social-card-clone` must be `display: none` on desktop, or the cloned cards
show up as stray extra entries in the row.

Desktop/tablet layout (768px+): the strip has a fixed side padding
(`--social-pad`, 2.5rem ≈ 34px) and a fixed gap between cards
(`--social-gap`, 16px); cards are `flex: 1 1 0` and share the rest equally.
The old invisible end-spacer cards are hidden (they made the side space
scale with card width). Names are `nowrap` and centred; below 1200px card
padding drops to 0.5rem so "Research profile" / "Google Scholar" fit.
768–991px: 3×2 grid with the same padding and gap.

## Liquid gotchas worth remembering

- Avoid parenthetical grouping in `{% if %}` (`and (x or y)`) — unreliable
  across Liquid implementations. Pre-compute with `assign` instead
  (e.g. sum two `.size` values and check `> 0`).
- `where_exp` (e.g. `site.data.supervision | where_exp: "s", "s.status == 'completed'"`)
  is genuine, standard Jekyll (since 3.2.0) — used for CV's live student-count
  sections (`show_cv_graduated_students`), which count directly from
  `supervision.yml` rather than storing a separate, redundant count anywhere.

## Text pills, favicons and home-screen icons

- Every pill that contains text has 6px corners (`$textPillRadius` at the
  top of `main.scss`: `.pub-badge`, `.publication-featured-badge`,
  `.publication-keyword-badge`, `.pub-cite-formats button`,
  `.pub-cite-copy`; the demo's `.rfd-badge` and `.rfd-state-pill` set 6px
  inline). Icon-only bubbles (`.engagement-type-pill`, map toggle, zoom
  and details buttons) stay round. New text pills use the variable.
- iPhone/iPad home-screen icon: `assets/img/apple-touch-icon.png` (180x180,
  opaque), from `brand/svg/apple-touch-icon.svg`: forest #1f352f square,
  cream hub, mint arms, mark at 74% of the tile. Never transparent: iOS
  fills transparency with black (the old `favicon-180.png` showed as a
  black square). `<meta name="apple-mobile-web-app-title">` = site title,
  so the name under the icon is "Kurt Marais", not the cut-short page
  title.
- Browser favicon: `assets/img/favicon.svg` = `brand/svg/favicon-adaptive.svg`
  (v2): tight viewBox `7.5 9 46 46` so the mark fills ~95% of the tab icon,
  light state forest/mint, dark state (system theme) cream hub with
  #9ab8aa arms. `favicon.ico` = 16/32/48px PNG renders of the light state
  (Safari and old browsers). Android: `/site.webmanifest` with
  `icon-192.png` / `icon-512.png` (same design as the Apple icon,
  `any maskable`). Regenerate rasters from the SVG sources, never edit the
  PNGs by hand.

## Established color palette

- Background: `#f7f6f1` light / `#202421` dark
- Link/accent: `#365b52` light / `#9ab8aa` dark (mint)
- Hero card: `#1f352f` light bg / `#f5f1e7` dark bg (deliberately distinct
  from the general link color — sampled from the actual hero CSS, not a
  guess)
- Badge background (keywords, featured, type-pill): `rgba(54,91,82,0.15)`
  light / `rgba(154,184,170,0.15)` dark
- Green stays the site's only accent, with no accent switcher for
  visitors (decided 2026-12-22, after the homepage was mocked up in
  maroon, navy and ochre, with dark backgrounds tinted to match). The
  dark background's slight green tint (`#202421`) is matched to the
  green; any future accent change needs a matching dark background, and
  the favicon, logo and About network recoloured too. Don't propose an
  accent switcher again.

## CV toggle flags (`_config.yml`)

`show_cv_awards`, `show_cv_associations`, `show_cv_grants`, `show_cv_service`,
`show_cv_professional_development`, `show_cv_graduated_students`,
`show_cv_links` — each gates one optional CV section. New sections should
follow the same pattern.

Section order: Qualifications, Academic Experience, Awards & Honours
(moved up at the owner's request), Students Graduated, Professional
associations, Grants, Roles & Service, Professional Development, Online
Profiles. Grants & Funding holds the USDP (the owner as a funded
scholar in the Stellenbosch, Fort Hare and Bath partnership; DHET paid
the university, so never word it as the owner holding the grant; no
amount, by the owner's choice). The Bath research visit it funded (May-June
2023) is under Academic Experience as "Visiting researcher". Awards (`_data/cv/awards.yml`) take an optional `link` /
`link_text` (shown as a green link under the entry); honour societies such
as Golden Key go under Awards, not Professional associations. Roles & Service (`service.yml`, heading
kept as "Roles & Service" by the owner) holds leadership roles too
(programme leader, module coordinators, choir chairperson); module
coordination is repeated on the Teaching page as a `.course-role` line
("Module coordinator since 20XX") under the course title.

CV requests (`_includes/cv-request.html`, `assets/js/cv-request.js`,
styles under `CV REQUEST` in `main.scss`): no CV file is ever put on the
site, because every copy includes referees (kept out of the public repo).
Visitors request it instead: a "Request CV" section, always the last on
the CV page (no link in the title row; the owner rejected that), holds a
short note and a "Request a copy" button that reveals a Formspree form (Title select Prof/Dr/Mr/Mrs/Ms/Mx/"--" for no title, sent as "--", "Name and
surname", email, "Organisation/Institution", purpose in the owner's order
Collaboration / Administrative / Examination / Speaker, panel or
conference invitation / Grant or funding application / Other, optional
message;
`_gotcha` honeypot). It posts with fetch (no Formspree script library, by
choice) and swaps in a thank-you line; field errors Formspree returns
(`{"errors":[{"field","message"}]}`) show beside the field. Formspree
emails the owner, who reviews and sends the CV by hand. All of it only
renders when `cv_request_form` in `_config.yml` holds the form address
(currently `https://formspree.io/f/xdegvwzg`); empty = no
section. The Contact block has no CV line (a "CV available on request"
link was added and then removed at the owner's request); arriving on
`/cv/#cv-request` still opens the form directly. Opening the form
focuses the form itself (`tabindex="-1"`, no outline), never a field:
focusing the Title select popped its list open on phones, and the owner
wants fields to respond only when clicked. Formspree's reCAPTCHA must stay off for this form (it blocks
background submissions); the honeypot handles spam. Without JS
the form shows at once and posts to Formspree directly. The PDF is kept
up to date by hand for now (a LaTeX build from the site's data was
discussed and deferred).

## Engagements list (`/engagements/`)

Same entry style as the Publications list (reuses the `.pub-*` classes):
title (links to `url`, new tab), italic venue/publication · location · date
(year if no date), dotted keyword line, badges, then green links ("Watch
video →" etc.) and Summary (`description`) / Abstract (not for posters)
panels. Markup `_includes/engagement-entry.html`, layout
`_layouts/engagements.html`, styles under `ENGAGEMENTS LIST` in `main.scss`
(`eng-` prefix), behaviour `engagements-filters.js` (Type, Years, Sort,
search; Summary/Abstract toggles).

- Type sections: Media engagements (`type` media/video/podcast/newspaper/
  interview/radio), Conference presentations, Posters, Seminars and panels
  (seminar + panel), Blog posts, Other engagements. Default order: year
  newest first; within a year, dated entries by `start_date`, then undated
  ones in file order.
- "Media engagements" (never "In the media", which is the homepage strip's
  name) is a picture grid (`.eng-grid`): 5 across from 992px (map open or
  not), 4 on tablets, 2 on phones:
  the same entry markup restyled as a card (picture, type line with the
  homepage's `.engagement-type-pill` icon and hanging indent, title,
  outlet and date; keywords, badges and links hidden; the title link's
  `::after` makes the whole card clickable).
- "View all" tile (`.eng-viewall`, markup in the layout, logic in
  `engagements-filters.js`, styles in main.scss): the grid shows its newest
  items and the tile, sized like a card ("+N more", "View all", "7 media
  engagements"), expands it in place; it then reads "Show fewer" / "Show
  the N most recent" with an up chevron. Shown: 4 on desktops (one row of
  5), 3 on tablets and phones (phones: two rows of 2). Items past that get `.is-extra`, hidden while the grid has
  `.is-collapsed`. No tile when it would hide only one item. While any
  filter or search is active the list has `.is-filtering`: every match
  shows and the tile hides. `order: 1` keeps the tile last after the sort
  moves entries back. The count uses the body font (a serif "+3" was
  rejected). The box's bottom margin adds the 1.1rem (phones 0.8rem) gap
  cards keep from `.eng-entry.has-image`, so type lines sit level. Resets
  on each visit; without JS the tile stays hidden and every item shows.
- Thumbnails: entries with an `image` (posters show the top of the image,
  blog posts) get a 128px (88px on phones) 16:10 thumbnail; play overlay
  for video/podcast. Entries without one get an icon tile only when sorted
  by date or title, so mixed lists line up. The type badge is hidden in the
  type sections (the heading says it).
- `.row > .ecm-shell` cancels part of the row gutter so the first section
  heading sits the same distance under the title row as on Publications.

## Sort and grouping (both lists, `assets/js/list-grouping.js`)

Sort options: By type (default), Newest first, Oldest first, A-Z, Z-A. By
type = the Jekyll-rendered type sections. Newest / Oldest regroup into one
section per year (same `.pub-section-label` heading) in that order; within
a year, dated entries first by date, then the original order. A-Z / Z-A =
one list without headings. Entries are moved, not copied, so open panels
and handlers survive; the list gets `is-by-type` / `is-by-year` /
`is-flat`. Filtering hides any section (type or year) left empty.
Spacing: `.pub-section` has `padding-bottom: 1.5rem`, so every gap from a
section's last entry to the next heading is ~41px, the same as from the
title row to the first heading (both pages, both groupings). The media
grid has no bottom padding of its own so it lands on the same 41px.

## Reinforcement demo (`reinforcement-demo.html`, `/reinforcement-demo/`)

Self-contained page: all CSS/JS inline, every class and CSS variable
prefixed `rfd-`, variables declared on `.rfd-wrap` (not `:root`) so nothing
leaks into other pages. Consequences worth remembering:

- JS reads colours with `getComputedStyle(.rfd-wrap)` — reading off `<html>`
  returns empty strings. Dark mode overrides the variables under
  `body.dark-mode .rfd-wrap`; a `MutationObserver` on `body`'s class redraws
  the SVGs when the theme changes (toggle; the
  starting theme is set before the demo draws).
- SVG node labels are appended to the `<svg>`, not inside `.rfd-node`, so
  label styles target `svg.rfd-network text` / `svg.rfd-rel text`.
- Outlined (not-diagnosed) nodes are `fill:none`; they need
  `pointer-events:all` or only the 2.5px outline is clickable.
- Site-wide `h1`–`h4` are uppercase, and that applies here too.
- Page title (`.rfd-intro h1`): Source Serif 4 at weight 500, the same as
  the homepage hero heading (`.hero-heading`), no rule under it, then a
  normal paragraph gap (1rem) before the intro. The front-matter `title`
  sets the browser tab; keep it the same as the h1.
- `CONNECTION_BOOST = 0.08` represents emotional reinforcement, an observed
  outcome of the dissertation's full simulation (not a parameter estimated
  from the transition table), and is not a placeholder. Keep it at 0.08:
  larger values (tried 0.15) leave tied agents stuck in one state for too
  long given the real posting odds (`POSTING` = dissertation Table 6.5, one
  tick = 24 hours).
- Demo-only rule `MAX_UNREINFORCED_TICKS = 4`: an agent that is NOT
  reinforced can't hold one state for more than 4 ticks; on the 5th it moves
  to one of its other two states, weighted by its own transition odds.
  Reinforced agents (an agent that *influences* it held the same state
  last tick, neutral included) can stay longer. Ties are directional:
  `[a, b, false]` means a influences b only; use `influencersOf()`, never
  an undirected neighbour list (that bug let Users 3/4 look reinforced by
  agents they only influence). That contrast is the point of the demo:
  isolated agents are more volatile than reinforced ones (500 seeds:
  33.9% vs 22.5% state changes per tick). "How this works" describes the
  rule; keep them in sync.
- Every stay past 4 ticks must be visibly explained on screen. Single-agent
  view: a "Reinforced" row. Two-agent view: the pair's "Shared" row plus
  one lighter "from others" row per agent (reinforced by influencers other
  than the selected partner). Both views have a "Reinforcing agent(s) at
  this tick" card. Stat-card headings live in `TEXT` (`streakTitle`,
  `reinforcedBy`, `propTitle`) and are written as plain phrases, not
  clipped labels.
- No one-sided thick accent edges anywhere (the owner sees them as an
  AI-generated tell). The disclaimer is a tinted block only
  (`--rfd-note-bg`, no border); a reinforced agent card in the tick
  inspector has a gold outline all round: the 1px border recoloured plus
  `inset 0 0 0 1px` ring (2px look, no size change as cards gain or lose
  reinforcement). The "Beta" pill under the intro stays as it is.
- Starting states: User 03 neutral and User 08 positive, so every directed
  reinforcement combination this network allows (influencer attribute ->
  influenced attribute x shared state x tie type, 18 in total) occurs in ticks 1-24 of the deployed
  run. Re-check coverage if the network, starting states, seeds or rules
  change.
- Sizes: network `max-width: 700px`; agents `NODE_R = 13.5`, isolates
  `ISOLATE_R = 11.5` (drawing units in a 760-wide viewBox). Keep network
  agents smaller than the Relationship panel's (34px).
- Network agents are keyboard-accessible (`tabindex`, `role="button"`,
  Enter/Space) and have an invisible `.rfd-hit` circle (r=30) so the small
  phone-size agents are still easy to tap (about 25px target at 390px).
- Colourblind mode is off for first-time visitors and remembers the last
  choice (`localStorage` key `rfdColourblind`).
- Highlights (network ties, Relationship capsule) only appear once a run
  has started (`runStarted`).
- Reinforcement is shown on the network only as a recoloured tie (same
  stroke width, so arrowheads don't grow), and in the Relationship panel as
  a capsule behind the pair. No highlights on individual network nodes.
- Colourblind-friendly toggle (`.rfd-cb` on `.rfd-wrap`): Okabe-Ito colours,
  + / − / 0 symbols on nodes, striped/dotted timeline cells. Saved in
  localStorage (`rfdColourblind`).
- Key (`aside.rfd-key`, inside the network panel, `.rfd-net-panel`): three
  groups, Agents / Sentiment / Ties. From 900px the panel is a grid: the key
  (210px) is centred both ways in a `minmax(230px, 280px)` second column, in
  the network's row only (row 3), and the SVG is `align-self:center` too, so
  the two are level. Never let the key span the hint/actions rows: that
  stretched them and left a big empty gap at the bottom of the panel before
  an agent was selected. Narrower, the key sits below the Run/Clear row and
  its groups use `auto-fit, minmax(180px, 1fr)`. The colourblind toggle is
  outside the panel, right-aligned just above it (`.rfd-toolbar`). Colourblind
  mode must never add or remove key text: the symbols and patterns show
  inside the sentiment chips (`.rfd-chip-sym` is `visibility:hidden` when
  off, so the chip size doesn't change). The old flex row wrapped and pushed
  the panels down when an extra colourblind line appeared.
- Editable wording: HTML between `EDITABLE TEXT` comments, plus the `TEXT`
  object at the top of the page's `<script>`. No em dashes in page copy.
  Copy follows the owner's academic writing style (no colons in prose, no
  serial comma, no ", so" clauses, no positional words such as "below").
  "How this works" paragraphs have no bold run-in labels ending in a full
  stop; the key term is bolded inside the first sentence instead.
  `TEXT` messages are single-quoted JS strings: apostrophes inside them must
  be the curly `’`. A straight `'` (e.g. `agent's`) is a syntax error that
  kills the whole script, so the network never renders. Check with
  `node --check` on the extracted script after editing.
- Selecting agents must never reset the network: colours stay at the
  current tick. The run button toggles run / pause / resume. `TICK_MS`
  is the x1 speed; the speed button cycles `SPEEDS` (x0.5, x1, x1.5, x2, x2.5)
  and divides `TICK_MS` by it, restarting the timer if playing.
- First run per page load scrolls to a panel (`guideOnFirstRun()`, `guided`
  flag in a plain variable, so a refresh/reopen resets it). Phones
  (<= 767px, the site's mobile breakpoint): the Relationship panel, only
  when a pair is selected (a single-agent run there doesn't use up the
  move). Tablets/desktops (>= 768px): the "A network of agents" panel
  (`.rfd-net-panel`), for any selection. The panel's top stops
  `GUIDE_GAP` (12px) below the screen top, or below `.site-header` when it
  is sticky (phones), so the heading is never under the header.
  It's a JS-animated scroll over `GUIDE_MS` (1s) with `behavior:'instant'`
  steps (Bootstrap's `scroll-behavior: smooth` on `:root` would otherwise
  fight each frame); the first tick waits `GUIDE_MS + GUIDE_PAUSE_MS`
  (`startPlayback(delayMs)`, timer `playDelay`, cleared by
  `stopPlayback()`). No wait if the panel is already in place (< 4px).
  Wheel/touch/key/mouse input cancels the move. Resume and later runs
  never scroll.
- Tick inspector: `#rfd-snapshot` ("All agents at tick N", below the
  timelines) shows from the start of every run and follows `currentTick`.
  Agents whose state differs from the previous tick get `.is-changed` and a
  "Changed from X" line (the line's space is always reserved so cards don't
  jump), plus a one-off `.is-flash` only when playback steps onto the tick.
  Every timeline cell in `#rfd-resultsBody` is clickable at any time
  (playing, paused, finished): a click pauses and jumps to that tick. The
  chevron (or a header click) minimises the panel. `revealedTo` (furthest tick reached this run) sets
  how much of each timeline is drawn, so stepping back doesn't hide later
  ticks; stat cards still use `currentTick`. New run / Clear reset it.

Homepage teaser card: markup in `home.html` (after `.research-strip`), styles
under `DEMO TEASER` in `main.scss`; the whole card is clickable via the
link's stretched `::after`. Icon (50px box, between the 44px Research focus
icons and the old 52px): an outline hand (1.6 stroke, filled with the page
background so it hides the rings behind it) tapping a three-ring target.
Index finger up, three curled fingers as bumps, straight thumb angled
down-left; fingertip just below the centre dot so the dot stays visible.
6s loop: hand presses and its outline turns mint (`teaserTap`), then the dot
and rings light up outwards (`teaserDot`, `teaserRing`, 0.25s steps).
Colours come from `--tap-rest` / `--tap-hot` on `.demo-teaser-icon`,
swapped to mint in dark mode. Border trace: `assets/js/demo-teaser-trace.js`
appends an SVG path (rebuilt on resize, corners match the 10px radius) that
starts mid bottom-left corner and runs anticlockwise; `.is-tracing` animates
`stroke-dashoffset` 100 -> 0 on `pathLength="100"` over 2.6s, while a second
animation fades opacity 0.8 -> 0 from 60% onward, so it dissolves before it
closes the loop. Never retraces or erases along the path. Card border:
solid, even all round, `$teaserBorder` (2px, top of `main.scss`) in
`$linkColor` (dark mode `#9ab8aa`); the old grey border with a 3px green
left edge was replaced. The trace is the "glowing rim": it runs down the
middle of that border at the same width (SVG offset by `-$teaserBorder`
to cover the border box; `BORDER` in the JS must equal `$teaserBorder`),
in a lighter colour with a soft double glow (`--rim-light` / `--rim-glow`:
mint `#6ea491` light, `#d4e4dc` dark). Keep the border a whole number of
pixels: Chrome rounds fractional borders down (1.5px drew as 1px), which
left the trace wider than the rim. First trace 30s after the page opens
(`FIRST_MS`; if the card is off screen then, it waits until the card is in
view), then every 60s (`EVERY_MS`).
Skipped for reduced motion and while the tab is hidden.
`pointer-events: none` keeps the stretched link clickable.

## Conference map (Engagements page)

Toggle `#ecm-toggle` sits in `.filters-wrapper`, left of the filters; panel
in `_includes/conference-map.html`; behaviour in `assets/js/conference-map.js`;
styles under `CONFERENCE MAP` in `main.scss`. Everything prefixed `ecm-`.

- Data: entries in `engagements.yml` with a `map:` block (`city`, `region`,
  `lat`, `lon`). One dot per region, on the most recent engagement's city;
  older ones listed in the card.
- Projection: coastlines are pre-rendered static SVG (d3-geo
  `geoEqualEarth().scale(155).translate([450,230])`, viewBox `0 0 900 460`).
  The JS `project()` is the same Equal Earth formula at the same scale and
  was checked against d3's output (within 0.01 units), so new dots only
  need lat/lon. Never hand-place pixel coordinates.
- The details card is docked below the map, never floating over it (a
  floating card collided with dots in the mockup's testing).
- The map opens above the list at every width. Desktop (>= 992px): the
  panel spans the content width as a 3-column grid `1fr | 600px map |
  1fr`, so the map (~307px tall) opens centred with the legend and hint
  under it. Opening the details adds `.has-details` to the panel
  (`setDetails()` in the JS): `grid-template-columns` animates the left
  column to `0fr` (0.6s), so the map glides left, and the details card
  fades in on the right after a 0.3s delay. Closing reverses it (the owner
  wants this sliding kept). The card is absolutely
  positioned in its grid area (`right: 1.1rem`, since a positioned item's
  last grid line is the padding edge) so it never changes the panel's
  height; the hint keeps its space (visibility, not display) for the same
  reason, so the list below never jumps. Reduced motion: no transitions.
  It used to be a 380px sticky right-hand column; dropped because it
  squeezed the Media engagements grid from 5 across to 3 (the owner
  prefers the map resized over the media cards).
- Details open/closed (`detailsOpen`), every width: the map opens with the
  details closed (centred on desktop). Only a **click** (or tap, or
  Enter/Space on a focused dot) opens them; hover never does. Once open,
  hovering (or keyboard focus on) another dot switches the card to that
  place. Clicking off the map or on empty map changes nothing (click-off
  dismissing was tried and found confusing). The only way to close them is
  the details toggle (`#ecm-details-btn`, `aria-pressed`; icon = two
  diagonal corners, top-left and bottom-right, as inline SVG since Font
  Awesome Free has none: pointing out while hidden, folded in while shown),
  which sits under the enlarge button in `.ecm-btns`,
  absolutely positioned in the panel's top-right (the head has
  `padding-right` for it; on desktop the card's `right` also clears it;
  on phones, with no enlarge button, it takes the top spot). Opening with
  the toggle and nothing picked shows the last place picked, else the most
  recent engagement on the map. Closing the map resets to closed.
- Zoom buttons: zoom out, zoom in, reset (in that order), 2.3rem with
  0.95rem icons (2.6rem enlarged); larger than the enlarge button. Phones (< 768px): the toggle is an icon-only 1.5rem bubble
  styled like `.engagement-type-pill`.
- Touch: a tap focuses a dot *before* its click fires, so focus from a
  pointer is ignored (otherwise tap shows then immediately hides the card).
  Blur/mouseleave only hide the card if that dot owns it.
- `map.online: true` → outlined gold dot (`.is-online`), "Online" in the
  card. Upcoming = `start_date` after the visitor's today (runtime check in
  JS, so it flips without a rebuild) → dashed ring (`.is-upcoming`), card
  says "Upcoming, <date>". Legend items for online/upcoming only show when
  a dot uses them.
- Dot sizes are screen pixels (`CORE_PX` 5, `HALO_PX` 10), converted to map
  units from the SVG's rendered width and the view (`unitsPerPx()`), resized
  by a `ResizeObserver`. Sizing in map units made dots ~1.4px on the 380px
  column. No white ring on the core (it made dots look smaller); the halo
  only shows on the active dot (halos merged into a blob over Europe).
- Pointer picking: `nearestDot()` picks the closest dot within `PICK_PX`
  (22px) of the pointer, for mouse hover and taps, so close dots
  (Trondheim/Malmö are ~18 map units apart) split the space instead of one
  blocking the other. The card stays on the last dot picked; there's no
  hide on mouse-out (that caused flicker). Hover only switches an open
  card (above), but always highlights: the dot under the mouse gets
  `.is-hover` (same halo and enlarged core as the selected `.is-active`),
  details open or not, cleared on pointer leave. Keyboard focus still
  works per dot.
- Zoom animates (`animateTo`, ~260ms ease-out, size changes geometrically
  around the fixed point so the zoom anchor stays put). Rapid clicks/wheel
  steps build on `goal()` (the target view), so they accumulate; dragging
  calls `stopAnim()`; `prefers-reduced-motion` zooms instantly.
- Zoom: +/−/reset buttons (bottom-left row), drag to pan when zoomed,
  mouse wheel only in the enlarged view (never hijacks page scroll). Zoom
  changes the SVG viewBox; strokes use `vector-effect: non-scaling-stroke`.
  Never set a halo/core size in CSS (`r:` in CSS overrides the JS radius);
  hover uses `transform: scale()`.
- Enlarge (768px and up): the panel and backdrop move to `<body>` while
  enlarged (the sticky column is its own stacking context) and move back on
  close; Escape/backdrop click closes. The overlay is anchored to the top
  (`top: 4vh`), never vertically centred: centred, a card height change
  re-centred the panel, slid the dot out from under the cursor and made the
  card flicker.
- `.ecm-stage > svg` targets the map only: a plain `.ecm-stage svg` rule
  also hit the Font Awesome zoom icons and blew them up to full width.
- Card: "Earlier in this region" is a newest-first list, one per line,
  capped at `MAX_EARLIER` (3) entries.
- Any engagement type can be mapped (Bath 2023 is a seminar); cards show the
  type via `TYPE_LABELS` in the JS. Heading: "Where I've presented".


## Side projects (not linked)

GatherSlot (gatherslot.github.io, group availability polls the owner
built) is deliberately kept off this site: no footer link, no CV
"Software" section, not in the `social` list (decided 2026-12-30 after
mockups of a footer line and a CV entry with its logo). Don't propose
linking it, or other side projects, again unless the owner raises it.
If it is ever added: use GatherSlot's own brand pack, a white-ish
monochrome version of its logo, never recoloured to the site's greens.
A white-ish mark only shows on a dark ground (dark mode, or a dark
backing tile in light mode); on the beige light-mode page it vanishes.

## Parked ideas (raise when the owner asks what features could be added)

- **Downloadable bio** (parked 2026-11-28, not soon): a public short
  (~50 words) and long (~150 words) bio in third person, shown as text
  with copy buttons, plus a PDF download and a headshot. It would sit on
  the About page or as a "Bio" section above "Request CV" on the CV page,
  with the text kept in one data file. It suits speaking invitations,
  where organisers want a bio and photo rather than the full CV.
- **Global site search** (parked 2026-11-30, revisit once the site has more
  content and more text on its pages): a magnifier button right of the
  colour-mode slider (and the `/` key) opening a search overlay. A
  Liquid-built JSON index (pages, publications, engagements, supervision,
  teaching, CV; safe mode, no plugin or Action) searched client-side,
  results grouped by type. About a day's work; index ~30-60 KB, loaded on
  first open. Judged not worth it yet (about eight pages; Publications and
  Engagements already have their own search). Cheaper interim option
  offered: keywords that link across pages (one keyword showing matching
  publications, engagements and theses).
  **Whenever this idea comes up, remind the owner** that search earns its
  place on long pages of plain text, such as blog posts hosted on the site
  itself. Lists of titles and metadata are already covered by the
  Publications and Engagements filters, so hosted text is the better use
  of the tool and the clearest sign it's time to add it.
- **Alternative logo: dotted ripples** (parked 2026-12-17, not now): the
  owner keeps this one concept for any future logo change and wants it
  included whenever alternative logos come up. A dark hub with three
  arcs of dots spreading out to the right, fading outwards, like an echo
  or a signal passing through a network (geometry and colours in
  `brand/concepts/dotted-ripples.svg`; not used anywhere on the site).
  Context: the owner wants a network mark that isn't an overt reference
  to their name (murmuration and echo are possible names for a research
  group). Turned down in the same round (don't re-propose): K-shaped
  marks (stem and hub, end nodes, leg from the arm, orbit as the stem, K
  in a ring), murmuration dot clouds, echoes of the current mark, rings
  of ties, and stars with the orbit as a curved stem (even, short-armed,
  swept and wide-angle, with or without nodes). Known weakness to solve
  if it's developed: the outer dots blur together at 16px.
- **Own code and a shareable theme** (parked 2026-11-30): first make the
  site entirely the owner's own code, then optionally publish it for
  others. Step 1 (~1 hour): rewrite the last of Paul Le's template
  (`_layouts/page.html` ~90% his, `_layouts/contact.html` unchanged, the
  skeleton of `default.html`, `cv.html`, `_includes/contact.html`); his
  licence line and footer credit can then go (MIT no longer applies once
  none of his code remains; a courtesy line is optional). Step 2 (1-2
  days): replace Bootstrap (155 KB) with ~100-150 lines of own grid and
  utility rules (most-used classes: `fw-bold`, `mb-5`, `mb-4`, `row`/`g-5`,
  `col-md-*`, `border-bottom`, `text-muted`, `d-block`); keep the phone
  no-sideways-scroll rule working. Keep Font Awesome (icons, like a
  typeface). Step 3, only if the owner wants it shared (2-4 more days):
  a template repository (recommended first; "Use this template") with
  placeholder content, everything personal in `_config.yml` / `_data`, the
  research network, avenues tree, conference map and CV request made
  optional and data-driven, the reinforcement demo left out, README,
  screenshots, MIT with the owner's copyright, topics `jekyll-theme` /
  `academic-website`. A `remote_theme` can come later if others adopt it
  (it would split the owner's site across two repos, harder in the web
  editor). Gem themes don't run on the standard Pages build. The owner
  would only do steps 1-2 if the style can be shared; worth it if there's a
  concrete use (students, colleagues, a software output on the CV).
