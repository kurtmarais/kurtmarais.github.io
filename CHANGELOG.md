# Changelog

Notable changes to kurtmarais.github.io. Earlier history was uploaded file-by-file
through the GitHub web UI and is not itemised; the site as of 2026-09-24
is the baseline. Add new entries at the top.

## 2026-12-30

### Changed
- CLAUDE.md: records that GatherSlot is kept off the site (no footer
  link, CV entry or profile icon), decided after mockups, and that any
  future use follows its brand pack (white-ish monochrome logo).

## 2026-12-22

### Changed
- CLAUDE.md: records that green stays the only accent, with no accent
  switcher (maroon, navy and ochre were mocked up and turned down).

## 2026-12-17

### Added
- `brand/concepts/dotted-ripples.svg`: a parked logo concept (not used on
  the site), kept for any future change of logo.

## 2026-12-16

### Changed
- Mobile menu, light mode: the page's content (text, cards, pictures)
  is dimmed while the menu is open instead of laying black at 8% over
  the page, so the beige background no longer darkens.
- Mobile menu, light mode: the page behind the open menu is dimmed with
  black at 8%, so it only gets less bright and keeps its beige (the
  beige wash greyed its text and the hero card).
- Mobile menu: square corners in both themes. Light mode: the menu is a
  light grey just darker than the page, and the page keeps its beige when
  the menu opens (its text and images fade) instead of taking a
  green-grey tint.

## 2026-12-10

### Changed
- Publications: the under-review paper is retitled "A data-derived
  agent-based model of daily sentiment dynamics among Twitter users
  disclosing depression" (was "Modeling emotional contagion through
  sentiment diffusion dynamics in depressotypic online social networks").
  Its file and address are renamed to match
  (/publications/data-derived-abm-sentiment-depression/); the old address
  forwards there (jekyll-redirect-from, now enabled in `_config.yml`).

## 2026-12-05

### Changed
- Mobile menu: 90% opaque in both light and dark mode. The extra steps
  around the theme fade (the menu going nearly solid during it) are
  removed.
- Switching light/dark mode with the mobile menu open: the menu reaches
  its final translucency halfway through the fade instead of easing to it
  after the fade ends.
- Body text is near-justified: still left-aligned, but long words can
  hyphenate and line lengths are balanced, so the right edge is even
  without stretched spacing. Abstracts stay fully justified.
- Homepage cards (hero, In the Media, demo teaser): drop shadows removed
  in both themes.
- Phone header: the same size at the top of the page and while
  scrolling. The space above the site name used to shrink by 1rem once
  the header stuck; that space is now part of the header.
- Mobile menu: the page can be scrolled again while the menu is open. On
  phones the column now hangs from the sticky header, so it moves with it
  (no jostling at the top or bottom of a page) and stays under the header
  line.
- Mobile menu: less see-through in dark mode (94%).
- Mobile menu (hamburger) is now a frosted side column from the right,
  under the header, in the page's own colour at 86% with a light blur
  (light and dark), so the page's text shows faintly through it, centred uppercase links, the current page in green (mint in dark
  mode), and LinkedIn / ORCID / Google Scholar / ResearchGate icons at
  the foot. Closes on the tinted page, on Escape and after a link is
  followed.
- Light/dark toggle: the page now crossfades as a whole (View
  Transition, 0.2s) instead of transitioning each element's colour, which
  made text lag behind the backgrounds on long pages. The toggle knob
  slides on top. Browsers without View Transitions switch instantly.
- Light/dark toggle: colours now fade across over 0.2s (the toggle's own speed) instead of
  switching in one frame (`.theme-fade`, only on a toggle, never on page
  load; off for reduced motion).
- Homepage In the Media: phone thumbnails taller, 5:2 instead of 3:1
  (about 131px instead of 109px high at 390px wide). Wider screens
  unchanged (the thumbnail already fills the card's height).

### Fixed
- Mobile menu on a phone held sideways: the lower links and icons no
  longer sit over the bare page when the list scrolls (the frosting only
  covered the first screenful), the list opens at the top each time, and
  short screens get tighter spacing.
- Phones: every page could be dragged about 10px sideways. The closed
  menu column sat just past the right edge, ready to slide in. The column
  now only fades in and its links slide instead.
- iPhone Safari: the toolbar area (back, forward, share, tabs) now changes
  colour with the light/dark switch, instead of only after the menu was
  opened.
- Switching light/dark mode with the mobile menu open: the page's text no
  longer shows clearly through the menu during the fade. The menu is
  nearly opaque while the fade runs (the fade leaves out its blur), then
  eases back to its usual frosting. The fade still runs and the menu
  stays open.
- Mobile menu on phones: now really attached to the header. The phone
  rule was placed before the general rule in the stylesheet, so the menu
  stayed pinned to the screen and could drift against the header (or
  over its line) when the page bounced at the top or bottom.
- Mobile menu: the page is held still while the menu is open, so the
  column no longer jostles when the page bounces at its top or bottom on
  phones, and never slides over the header line.

## 2026-12-04

### Added
- CV, Grants & Funding (now shown): University Staff Doctoral Programme
  (USDP) scholar, 2021–2026, moved from Professional development. Listed
  as a funded scholar in the Stellenbosch, Fort Hare and Bath
  partnership, without an amount.
- CV, Academic Experience: visiting researcher at the University of Bath,
  May–June 2023.

## 2026-12-02

### Added
- CV request form: a "--" option for Title, for people who prefer no
  title. The request arrives with Title "--".

## 2026-12-01

### Changed
- The Contact block's email link (and `llms.txt`) now uses
  `maraisk+web@sun.ac.za`, while the text still shows
  `maraisk@sun.ac.za`. The tagged address reaches the same inbox but only
  appears on this site, so mail sent to it can be traced to the site. Set
  as `email` and `email_display` in `_config.yml`.
- About page, Research avenues: the intro now says the avenues are the
  core research agenda but are not an exhaustive listing of research
  interests.

## 2026-11-30

### Added
- About page, Research avenues: an asterisk marks projects open to
  collaboration (infodemiology of social media and mental health,
  misinformation and disinformation, depression self-screening
  inventories, live moderation of harmful text, wearable-derived
  well-being benchmarks, language models for low-resource languages),
  with "* Open to collaboration" in the key. Set with `open: true` in
  `_data/research_avenues.yml`.
- About page: a "Research avenues" tree with five
  avenues and their current and future projects, as an organogram on wide
  screens and a vertical tree on tablets and phones. Content is in
  `_data/research_avenues.yml`. About sections now run Biography,
  Research interests, Academic position, Research avenues, Collaboration.
- `LICENSE.txt`: a copyright line for Kurt Marais (2026) alongside Paul
  Le's original 2021 line from the template the site started from.
- Footer: "© August 2026 Kurt Marais" on the right of the theme credit
  (stacked under it on phones).
- Homepage cards carry an invisible source note (an HTML comment plus
  `data-source` and `data-author` attributes) so copied card HTML still
  names the site.

### Fixed
- Footer on narrower desktops and tablets: when the social icons would
  wrap beside the page links or the name would break onto two lines, the
  name centres above the links and the icons move to their own centred
  row under them, as on phones.

### Changed
- Research page intro now opens with behavioural operations research:
  "My research falls within behavioural operations research, namely the
  use of operations research methods to model and understand human
  behaviour."
- About network diagram: hovering over, clicking, dragging or tapping any
  node gives its connecting lines a subtle glow, and the nodes it isn't
  connected to fade back, so its neighbourhood stands out. A clicked or
  tapped node stays selected until a click or tap anywhere else on the
  page.

## 2026-11-28

### Fixed
- CV request form: pressing "Request a copy" no longer opens the Title
  list by itself on phones. No field is selected when the form opens;
  each responds only when clicked or tapped.

### Added
- CV page: a "Request CV" section, always the last on the page, where
  visitors can request the CV (title, name and surname, email,
  organisation or institution, and purpose: collaboration,
  administrative, examination, speaker, panel or conference invitation,
  grant or funding application, or other) through a Formspree form,
  which emails the request so it can be reviewed and the CV sent by
  email. A link to `/cv/#cv-request` opens the form directly.

## 2026-11-27

### Changed
- Behavioural operations research is now named across the site: in the
  About page's "Research interests" paragraph; as a third research-field
  node in the About network diagram (and its legend), sitting between
  Operations Research and the behaviour-related techniques; in the site
  description shown in search results and link previews; in the
  Supervision page's "Prospective students" project areas; and as a
  keyword on the dissertation, which now has a keyword list drawn from its
  abstract.

### Added
- Leadership and service roles. The CV's "Roles & Service" section is
  switched on: Programme Leader for BComHons (Operations Research) since
  January 2026, module coordinator of Methods of Operations Research
  (2023–), Information Systems 112 (2021–) and Business Analytics 214
  (2020–), Employment Equity Representative (2020–) and Chairperson of the
  Stellenbosch University Choir (2017/18). The Teaching page notes the module
  coordination under each course (Business Analytics 214 is now shown as
  ongoing, 2020–), and the About page lists the programme leadership under
  "Academic position".

## 2026-11-19

### Added
- CV: "Awards & Honours" is switched on and sits directly after Academic
  Experience, with three entries: the 2026 Postgraduate Student Award
  nomination (Research and Innovation Excellence Awards, with a link to
  the awards booklet), top student in Operations Research Honours (2016)
  and Golden Key International Honour Society membership (2014).
- Publications: a "Work in progress" status for manuscripts being written
  but not yet submitted (`status: in-progress`). They appear in their own
  section after Theses with a grey "Work in progress" badge, showing the
  title and authors only.

## 2026-11-18

### Changed
- Reinforcement demo: the disclaimer is a plain tinted block (its thick
  left edge is gone), and reinforced agent cards in "All agents at tick N"
  have a gold outline all round instead of a thick left edge.

### Added
- On screens 1440px wide and up, a faint, still dot grid fills the empty
  space beside the homepage's three centred cards, fading towards the page
  edges. Smaller screens and phones are unchanged.

### Changed
- The homepage demo card has a solid green border all round instead of a
  grey border with a thick green left edge. The light that travels around
  the card every minute now runs along that border as a glowing rim, in a
  lighter mint (near-white in dark mode) with a soft glow.
- The footer's page links follow the header's order (Home, About,
  Teaching, Supervision, Engagements, Publications, CV) and are read from
  the same list, so reordering the menu updates both.

## 2026-11-16

### Changed
- Light mode is the default again, and a visitor who turns dark mode on
  keeps it on every page and visit, as before 2026-11-15. The device's
  light/dark setting is no longer followed. A saved dark choice still
  applies before the page first appears, without a light flash.
- Longer texts rewritten in the site's academic writing style: the About
  page (biography, research interests, collaboration), the guest lecture
  on the Teaching page, "Prospective students" on Supervision, "Research
  collaboration" on Publications, the English summaries on the
  Engagements page, the World Mental Health Day video page and the DPR
  lexicon description, and the reinforcement demo (intro, disclaimer, panel
  descriptions, "How this works" and the longer on-screen notes; the bold
  run-in labels became bold key terms within the sentence). Published
  abstracts, student thesis abstracts and Afrikaans texts are unchanged.
  Also fixes "their won mental health".

## 2026-11-15

### Changed
- Icons load from a 87 KB file holding only the icons the site uses,
  instead of the full 1.5 MB Font Awesome set. Every page is about
  1.4 MB lighter; the icons look the same. Adding an icon works as before:
  a page with an icon not yet in the small file loads the full set, and a
  GitHub Action updates the small file automatically after each push.
- The three blog-post thumbnails on the Engagements page are resized from
  full camera size to 640px wide (6.7 MB down to 91 KB). The page now
  loads about 2 MB instead of about 9 MB.
- The site follows the device's light/dark setting until the visitor
  picks a theme with the toggle, and changes with it live (e.g. a phone
  switching to dark at sunset). A choice made with the toggle still wins.
  The theme is applied before the page first appears, so dark-mode
  visitors no longer see the light page flash first.
- Inner-page titles (Publications, Engagements, CV, Supervision, About,
  Research, Teaching) are now each page's main heading for screen readers
  and search engines; they look the same.

### Added
- A `<main>` region around each page's content, so screen readers can
  jump straight to it.
- Canonical link on every page, a browser-bar colour that matches the
  site theme, and dark scrollbars and form controls in dark mode.

## 2026-11-12

### Changed
- Every pill that contains text (publication badges, Featured, keyword
  badges, the Cite tabs and Copy button, the demo's Beta label and state
  pills) has 6px rounded corners instead of fully round ends.
- iPhone/iPad home-screen icon: a forest-green square with the cream and
  mint mark, named "Kurt Marais". The old icon was transparent, which iOS
  shows on black, and was named after the page title.
- Browser tab icon: the mark now fills the icon (about 15px of a 16px tab
  icon, was about 11px), and on dark browser bars it switches to a cream
  hub with light mint arms instead of a dark green hub that nearly
  disappeared. The .ico fallback is regenerated to match.

### Added
- Android "Add to Home screen" support: a web manifest with 192px and
  512px icons in the same forest-green style as the iPhone icon.

## 2026-11-11

### Changed
- Reinforcement demo wording revised to the site owner's academic writing
  style: no colons in running prose, no sentences opening with How or When,
  no text that has the demo, panel, simulation or arrows "doing" things,
  digits for 12, and a fixed typo ("phenomenon"). Applies to the
  disclaimer, the network and Relationship panel intros, three "How this
  works" paragraphs and three interactive messages. Meaning is unchanged.
- Supervision page, prospective students: "Master's" (was "Masters") and no
  serial comma.

## 2026-11-10

### Changed
- Footer theme credit on phones: centred, with a little more space between
  it and the social icons above. Tablets and desktops are unchanged.

## 2026-11-09

### Changed
- Footer on every page: "© 2026 Kurt Marais" is replaced by a credit to the
  site's theme: "Based on the academic Jekyll theme by Paul Le", linking to
  github.com/LeNPaul/academic.

## 2026-11-08

### Removed
- The floating World Mental Health Day 2026 button on every page (October
  is over). The video stays on the Engagements page and its own page.

## 2026-11-07

### Changed
- Publications and Engagements: about twice the space between the last
  entry of a section and the next section heading, the same as above the
  first heading.

## 2026-11-06

### Changed
- Engagements map, desktop: dots light up when the mouse is over them even
  while the location details are closed (hovering still doesn't open them).

## 2026-11-05

### Changed
- Engagements map: the location details now open only when a dot is
  clicked (or tapped), and stay open. While open, hovering another dot
  switches to that place. Clicking off the map no longer closes them; a new
  show / hide details button under the enlarge button does, and the map
  glides back to the centre.

## 2026-11-04

### Changed
- Engagements map, desktop: the map opens centred. Hovering a dot glides it
  smoothly to the left and fades in the details beside it; clicking an
  empty part of the map, or anywhere off it, glides it back to the centre.
  Clicking off now also closes the details on mouse devices.
- Engagements map: zoom out now comes before zoom in, and the zoom buttons
  and their icons are larger.

## 2026-11-03

### Changed
- Engagements page, desktop: the map now opens above the list, full width,
  with the map on the left and its details and legend beside it. The media
  row keeps four items plus "View all" with the map open (it used to drop
  to three larger cards).

## 2026-11-02

### Added
- Engagements page: "Media engagements" shows only its newest items (four
  on desktops, three on tablets and phones) plus a "View all" tile that
  expands the rest in place and collapses them again. Searching or
  filtering always shows every match.

## 2026-11-01

### Changed
- Engagements page: the media section is now headed "Media engagements"
  ("In the media" stays on the homepage). Its cards are smaller: five
  across on desktops (three while the map is open), four on tablets, two
  on phones.

## 2026-10-31

### Changed
- Engagements page: the "In the media" cards show the type icon (the same
  icon pill as the homepage) before the type, e.g. "Video".

## 2026-10-30

### Changed
- Engagements page: rebuilt in the Publications page's style. Entries are
  grouped by kind (In the media, Conference presentations, Posters,
  Seminars and panels, Blog posts), each with title, venue and date,
  keywords, and links, with summaries and abstracts behind toggles. "In the
  media" is a picture grid; posters and blog posts show their thumbnails.
- Engagements and Publications: the Sort menu starts on "By type". Choosing
  "Newest first" or "Oldest first" regroups the list by year; A-Z / Z-A
  show one list.

### Fixed
- Engagements: the Years filter now filters the list (it had no effect).

## 2026-10-29

### Added
- Publications: two sole-author journal articles under review, "A hybrid
  approach to constructing a domain-specific sentiment lexicon for
  depression-related social media text" (submitted 2025) and "Modeling
  emotional contagion through sentiment diffusion dynamics in depressotypic
  online social networks" (submitted 2026).

### Changed
- Publications page: clicking a title now opens the publication at its
  source (the journal or repository, via its link or DOI) in a new tab,
  instead of its page on this site. Papers under review aren't linked.
- Publications page: the "Journal impact" figure is replaced by the
  journal's Scimago quartile, shown as "SJR Q3 · 2025" (entered by hand
  per paper; journals not in Scimago show no badge).

## 2026-10-28

### Changed
- Publications: authors are entered once, with full names. Author lines
  on the publications list, each publication's page and the homepage read
  "K Marais, JA Smith, T Ndlovu" (initials without full stops, your name in
  bold). Cite uses initials for APA, Harvard and IEEE and full first names
  for MLA, Chicago, BibTeX and RIS. Your publications now list you as
  "Kurt Marais".

## 2026-10-27

### Changed
- Publications page: keywords appear as a plain line under each entry's
  journal line (no bubbles). Clicking a keyword shows only the publications
  with that keyword; clicking it again shows everything. The keyword pills
  inside the opened abstract are gone, so keywords aren't shown twice.

## 2026-10-26

### Changed
- Publications page: entries are grouped into sections (Journal articles,
  Under review, Datasets, Theses; conference papers and book chapters when
  added), newest first. Your name is bold in
  the author list, each entry has a type badge, and journal articles show a
  live journal impact figure from OpenAlex where available. View paper,
  DOI, Abstract and a new Cite button sit under each entry; Cite gives APA,
  Harvard, MLA, Chicago, IEEE, BibTeX and RIS, with copy and download. The
  existing filters, sort and search are unchanged, and "Under review"
  appears as a type when a paper has `status: under-review`. Papers under
  review show only their title, authors and status (no journal, abstract
  or Cite).

## 2026-10-16

### Added
- Engagement: "Get to know the members of ORSSA: Kurt Marais" (ORSSA blog,
  16 October 2026), as a blog post with thumbnail and link.

## 2026-10-10

### Fixed
- World Mental Health Day button in dark mode: the ribbon icon and text
  are white, as in light mode (they were picking up the mint link colour).

## 2026-10-09 (5)

### Changed
- World Mental Health Day 2026 video: no Abstract toggle on its Engagements
  card (it stretched the card and distorted the thumbnail). The full post
  text still shows on the video page (`page_text` instead of `abstract`).

## 2026-10-09 (4)

### Changed
- Video pages: the embedded video frame is 16:9.
- World Mental Health Day button: SDG Goal 3 green (Good health and
  well-being) with white text, and 1.5 times larger on tablets and
  desktops. It floats over the page, so page spacing is unchanged.
  When it shrinks to a circle, its icon changes from the video camera to
  a white awareness ribbon (back to the camera when it opens).

## 2026-10-09 (3)

### Changed
- World Mental Health Day button: on the right on every screen size
  (opening leftwards), slightly larger (2.5rem), and a fixed size so the
  closed circle no longer squashes narrower than the icon on phones.
- On touch screens (phones, tablets) the button now shows its full text on
  every page before shrinking, since there's no hover to reveal it later.
  With a mouse it still does this once per visit.

## 2026-10-09 (2)

### Added
- Floating World Mental Health Day 2026 button on every page, top left
  below the header, shown 1–31 October and linking to the video page. On
  the first page of a visit it shows its full text, then shrinks to a
  round video icon; hovering (or keyboard focus) opens the text again, and
  a tap on a phone goes straight to the video.
  On phones it sits on the right, opening leftwards. Dark green in light
  mode, mint in dark mode.

### Changed
- Video pages: the embedded video is larger and centred, filling the
  content width on phones and up to 800px on wider screens, keeping its
  proportions.
- World Mental Health Day 2026 video: new thumbnail (Stellenbosch
  University image), and no longer featured in the homepage "In the
  Media" card (the floating button promotes it instead).

## 2026-10-09

### Added
- Video pages (`/videos/<slug>/`), built like the poster pages: the video's
  description and keywords, then the embedded video (LinkedIn's "Embed this
  post" frame) and a link to the original post.
- Mental Health Awareness Month / World Mental Health Day video
  ("World Mental Health Day 2026: Understanding how emotions spread through
  social media", Stellenbosch University on LinkedIn, 10 October 2026) as a featured media engagement
  linking to its video page, with the post's text as the description. The
  thumbnail goes in `assets/img/engagements/su_thumbnail.png`.

## 2026-10-05 (2)

### Changed
- Homepage "In the Media": items are ordered newest first by date, so the
  most recent featured engagement is always shown first.
- Podcast type icon is slightly larger in its bubble (Engagements page and
  homepage) so it reads clearly.
- Podcast thumbnails use the play button, like videos, instead of
  headphones.
- The play button's dark bubble is more see-through, so more of the
  thumbnail shows (videos and podcasts).

## 2026-10-05

### Added
- Podcasts as a media format (`media_format: podcast`): podcast icon and
  "Podcast" label, a headphones overlay on the thumbnail, and a "Listen to
  episode →" link, on the Engagements page and the homepage "In the Media"
  strip.
- First podcast entry in `engagements.yml` (image, link and details still to
  be filled in).

## 2026-09-28

### Changed
- Reinforcement demo: the one-off move on the first run now depends on the
  screen. Phones still go to the Relationship panel (with two agents
  selected); tablets and desktops go to the top of the "A network of
  agents" panel instead, whatever is selected.

## 2026-09-26 (11)

### Changed
- Reinforcement demo: the one-off move to the Relationship panel now stops
  with the panel's top just below the site header on phones (the header
  stays pinned there and was covering the heading), and just below the top
  of the screen on tablets and desktops. The move takes one second and the
  run starts once it has settled, instead of ticking while the page scrolls.

## 2026-09-26 (10)

### Added
- Reinforcement demo: the first time "Run simulation" is pressed with two
  agents selected, the page moves down to the Relationship panel so the
  interaction is in view. It happens once per visit; after that the page
  stays where the visitor puts it until it is refreshed or reopened.

## 2026-09-26 (9)

### Changed
- Engagements list and homepage "In the Media" strip: the type icon now
  works like a bullet (hanging indent). When the meta line wraps on
  smaller screens, the following lines line up with the first line's text
  instead of running back under the icon, and the icon is centred on the
  first line.

### Added
- Homepage "In the Media" card: swipe left or right with a finger (or pen)
  to move to the next or previous item, as on the social links carousel on
  phones. Vertical swipes still scroll the page, a swipe that starts on a
  link doesn't open it, and a swipe restarts the autoplay timer. Mouse
  drags do nothing; the arrow buttons are unchanged.

## 2026-09-26 (8)

### Removed
- Unused files: `assets/apple-icon-152x152.png`,
  `assets/img/network-github-1.png` / `.ico` (old icons) and
  `assets/libs/bootstrap/bootstrap.min.css.map` (developer source map; its
  pointer at the end of `bootstrap.min.css` is removed too).
- Stale "placeholder monogram" comment above the homepage headshot.

## 2026-09-26 (7)

### Changed
- Reinforcement demo stat cards: clearer headings ("Duration of current
  state", "Reinforcing agent(s) at this tick", "Breakdown of states
  experienced thus far"); the "this run" tag is removed.

## 2026-09-26 (6)

### Changed
- Homepage "Find me online" cards (tablet and desktop): a fixed side
  padding on the strip and slightly wider, equal gaps between cards; the
  cards share the remaining width, so spacing stays the same at every
  screen size.

## 2026-09-26 (5)

### Changed
- Homepage demo card: the description runs to the card's right edge,
  with the same gap on the right as on the left.

## 2026-09-26 (4)

### Changed
- Homepage hero card and demo card: the text under each title now runs
  as wide as the title's longest line (instead of a fixed, narrower
  width), never past it.

## 2026-09-26 (3)

### Changed
- Reinforcement demo title: same weight as the homepage hero heading, with
  a normal paragraph gap before the intro text.
- Homepage demo card icon: simpler outline hand (index finger, three
  curled fingers, straight thumb) tapping the target, at 50px.

## 2026-09-26 (2)

### Changed
- Reinforcement demo: title is bold, with no line under it (same space).
- Homepage demo card icon: a hand tapping a target instead of a network.
  The hand presses and changes colour, then the target's centre, middle
  and outer rings light up in turn. Mint in dark mode.

## 2026-09-26

### Changed
- Reinforcement demo: browser tab now reads "Simulating reinforced
  sentiment", matching the page heading. The heading uses Source Serif 4
  and has the same line and spacing below it as the other pages' titles.

## 2026-09-25 (12)

### Fixed
- Phones and tablets: pages no longer slide sideways. Every page was 7px
  wider than the screen because the layout rows stuck out past the page
  padding; below 992px the rows now fit exactly, with text in the same
  place as before.

## 2026-09-25 (11)

### Fixed
- Homepage "Find me online" cards on tablets and small laptops: names no
  longer wrap or sit left-aligned. Tablets (768–991px) show three cards per
  row in two rows; 992–1199px uses the full width for one row; all cards
  are the same width and names are centred.

## 2026-09-25 (10)

### Fixed
- Reinforcement demo, Relationship panel: more space between the two agent
  rows and the tie description. Each agent is now its own row with a fixed
  gap, so the pills can't touch, even when they wrap on small screens.

## 2026-09-25 (9)

### Changed
- Reinforcement demo key: moved into the "A network of agents" panel as a
  box floating beside the network, level with its middle (below it on
  smaller screens), grouped into Agents, Sentiment and Ties; the
  colourblind toggle sits just above the panel on the right. Turning colourblind mode on only changes the swatches
  (symbols and patterns appear inside them), so nothing shifts.

## 2026-09-25 (8)

### Fixed
- Reinforcement demo: the network didn't render after the wording update.
  Two messages had a straight apostrophe inside a quoted string
  (`agent's`), which broke the page script; replaced with ’.

## 2026-09-25 (7)

### Changed
- Homepage demo card trace: the first trace now runs 30 seconds after the
  homepage opens (or as soon as the card is in view after that), then
  every minute.

## 2026-09-25 (6)

### Added
- Homepage demo card: every minute a thin line in the card's left-border
  green traces the border from the bottom-left corner, anticlockwise,
  fading out as it nears the start again. Off for visitors who prefer reduced motion.

## 2026-09-25 (5)

### Changed
- Engagements map: all presented talks with a known location are mapped.
  The 2026 EMS Research Impact Day poster and the Stellenbosch talks
  (2021 to 2025, plus the online 2022 SoTL conference hosted by
  Stellenbosch University) now sit on a Stellenbosch dot for the Western
  Cape. A card's "Earlier in this region" list shows at most three
  entries, newest first.

## 2026-09-25 (4)

### Fixed
- Engagements map: hovering dots in the enlarged map no longer makes the
  map jump or the card flicker (overlay anchored to the top; the card
  stays on the last dot instead of hiding on mouse-out).
- Map dots are now a fixed 10px on screen at every size (they were about
  3px on the small map), with no white ring, and the nearest dot within
  22px of the pointer responds, so small and close-together dots are
  easier to hit.

## 2026-09-25 (3)

### Added
- Engagements page conference map: MAP control in the filter row opens an
  Equal Earth world map with one dot per region where a conference talk or
  poster was presented in person, with a details card. Sticky right-hand
  column on desktop, above the list on smaller screens. Dots come from new
  `map:` blocks in `_data/engagements.yml`. Online events (Malmö 2024)
  show as an outlined gold dot; events with a future `start_date` show as
  "Upcoming" until their date. Zoom buttons and drag-to-pan in the map, an
  enlarge button (tablet and desktop) that opens a large overlay with
  mouse-wheel zoom, and earlier events listed newest first. Zoom animates
  smoothly (instant for visitors who prefer reduced motion).
  Any engagement type can be mapped (Bath 2023 seminar added); cards show
  the engagement type; heading renamed "Where I've presented".
- Reinforcement demo: speed button next to Run (x0.5, x1 default, x1.5,
  x2, x2.5). "All agents at tick N" below the timelines shows every
  agent's state and who reinforces it, with totals, throughout the run;
  agents that just changed state are highlighted with what they changed
  from. Click any tick in the timelines, at any point, to jump to it. The
  panel minimises with a chevron. Stepping back keeps the rest of the
  timeline visible.

## 2026-09-25 (2)

### Fixed
- Reinforcement demo links (dissertation link on the demo page, "Open the
  demo" on the homepage card) no longer turn Bootstrap blue on hover in
  light mode; they keep the site's link colour.

## 2026-09-25

### Added
- `/reinforcement-demo/`: interactive, seeded illustration of emotional
  reinforcement built on the dissertation model's transition and posting
  probabilities. Supports site dark mode and reduced-motion preferences.
- Homepage "Try it yourself" teaser card linking to the demo (styles in
  `_sass/main.scss` under DEMO TEASER); same width as the hero and "In the
  Media" cards, opens in a new tab.
- Demo: reinforcement shown as a highlighted tie in the network and a
  highlight around the pair in the Relationship panel; run button
  pauses/resumes; slower ticks (900ms); selecting agents no longer resets
  colours; state pills solid (diagnosed) vs outlined (not diagnosed);
  larger labels and network; colourblind-friendly toggle; full dissertation
  title; no em dashes. Demo rule: an unreinforced agent can't hold one
  state for more than 4 ticks (reinforced agents can); reinforcement
  includes shared neutral states. Reinforcement follows tie direction; each
  agent's timeline shows when and by whom it is reinforced; the pair view
  adds "from others" rows for reinforcement from outside the pair. Highlights only appear once a run starts. Page text grouped in marked EDITABLE TEXT blocks.

## 2026-09-24 (7)

### Changed
- Publications page: publication titles open their page in a new tab; DOI
  links, and the "View publication" / "view at publisher" links on each
  publication's page, now open in the same tab.

## 2026-09-24 (6)

### Changed
- "Research collaboration" moved from the Supervision page to the bottom of
  the Publications page.
- Collaboration and prospective-student paragraphs point to the contact
  details below them instead of repeating the email address.

## 2026-09-24 (5)

### Added
- Supervision page: "Research collaboration" section (co-authored research)
  above "Prospective students", which now invites self-funded PhD and
  Masters candidates and lists current areas of interest.

## 2026-09-24 (4)

### Added
- schema.org JSON-LD on every publication page (`ScholarlyArticle`,
  `Dataset`, `Thesis`), generated from the same front matter as the Google
  Scholar tags.
- `llms.txt`: current and future research directions, collaboration
  interests, self-funded PhD/Master's supervision, professional
  memberships, and a preferred citation for the DPR lexicon.

## 2026-09-24 (3)

### Added
- `/llms.txt` and `/llms-full.txt`: plain-text research summary for language
  models and AI search tools, generated from site data via
  `_includes/llms.txt`. Not in the nav or sitemap.

## 2026-09-24 (2)

### Fixed
- Gotham `@font-face` URLs now match the actual filenames in
  `assets/fonts/` (they pointed to `Gotham-Book.woff2` etc., which 404'd).

### Removed
- Unused templates `_layouts/courses.html`, `_layouts/people.html`,
  `_layouts/post.html` and `_includes/publications-list.html`. No page
  used them; the built site is unchanged.

## 2026-09-24

### Changed
- Engagement type icon/label and date formatting moved into shared includes
  (`_includes/engagement-type.html`, `_includes/engagement-date.html`), used
  by both the Engagements page and the homepage "In the Media" strip.
  Rendered output is unchanged.
- README files updated to describe the current site.

### Removed
- README files and `CHANGELOG.md` are no longer published as pages on the
  live site or listed in `sitemap.xml`.
- Dead `shortcut icon` link to a non-existent `/assets/favicon.ico`.
