# DESIGN.md

Binding design rules for this site. Read this file before every UI task and obey it. If a request conflicts with a rule, name the conflict and get a decision before building.

- **Audited:** `main` at `a094afd`, 2026-12-31. Status tags updated after the redesign the same day.
- **Slide pages:** Home, Personal and Résumé follow section 13, approved by Bri on 2026-12-31. Where section 13 differs from sections 4 to 10, section 13 wins on those pages only.
- **Precedence:** this file governs visual design. `BEST_PRACTICES.md` governs code structure. `CONTENT_GUIDE.md` governs content files.
- **Tags:** **[now]** is already true in the code. **[change]** is a rule the code does not fully meet yet.

## 1. Direction: editorial

The site is a publication about decisions. Type carries the argument, images are evidence, and rules (lines) separate ideas.

Why it fits:

- The code is already editorial: Pagio headlines, Newsreader text, a warm paper ground, hairline rules, a narrow reading column. **[now]**
- The product is reasoning. Security Assessment, Safe Passage and the Cookbook already run as long-form written narratives.
- Most enterprise work is under NDA and has few publishable screens. Editorial layouts can carry a case on type and diagrams. A screenshot-led style cannot.

The other four directions are rejected. Do not borrow from them: no raw brutalist grids, no terminal styling, no soft beige minimalism, no black-and-white-only pages.

## 2. Stack facts

| Expected | Actual in this repo |
|---|---|
| Tailwind config | None. Tailwind is not installed. |
| shadcn/ui | None. No `components.json`, no Radix. |
| Styling | CSS Modules plus tokens and `.text-*` utilities in `app/globals.css` |
| Framework | Next.js 16 App Router, React 19, TypeScript 6 |
| Class joining | `classnames` |
| Content | Markdown and YAML in `content/`, validated in `lib/validators.ts` |

**Rule:** do not add Tailwind or shadcn/ui. Either one creates a second styling system beside about 3,000 lines of working CSS Modules.

## 3. Fonts

| Role | Font | Weights | Token | Status |
|---|---|---|---|---|
| Display | **Pagio** (self-hosted, `/public/fonts`) | 400 only | `--font-display` | [now] |
| Body | **Newsreader** | 200, 400, 800, plus a 400 italic for running text | `--font-serif` | [now] |
| Labels and data | **Archivo** | 200, 400, 800 | `--font-sans` | [now] |

**Who does what**

- **Pagio:** page and section headlines. Never below 48px.
- **Newsreader:** everything that is read, including leads and pull quotes.
- **Archivo:** navigation, buttons and short uppercase labels at 800. Anything measured or indexed at 400: figures, years, case numbers, chart axes, hex values, figure captions. Also the résumé h3s, on that page only. Never running text.

**Titles are never italic.** Not on any page, not for emphasis. An emphasized word in a title takes the accent color and stays upright. Italics are allowed for a stressed word or a book title inside running text, nowhere else. **[now]**

**Never use:** Martian Mono or any other monospace face, Inter, Roboto, Open Sans, Arial, Helvetica, or system-ui. Fallbacks are the generic `serif` and `sans-serif` keywords only.

**Pagio has one weight.** Never set it to 200 or 800. The browser would fake the bold. Pagio gets contrast from size. The 200 vs 800 contrast comes from Newsreader and Archivo.

## 4. Type scale

Each step is 3x the one before it. Nothing sits in between, except on slides (section 13) and case pages (section 14).

| Step | Desktop | Mobile (720px and below) | Line height (desktop) | Use |
|---|---|---|---|---|
| Hero | 162px | 64px | 144px | One h1 per page, 45 characters or fewer |
| Headline | 54px | 48px | 56px | Page titles, section headlines, pull quotes, key figures |
| Body | 18px | 16px | 28px | All reading text, leads, card titles |
| Label | 12px | 12px | 16px | Labels, captions, navigation, buttons |

- **Two exceptions to 3x.** Label to body is 1.5x, because 6px text is unreadable. The mobile hero is 64px, because "impossible" at 72px overflows a 375px screen.
- **Hierarchy uses 200 against 800.** A 54px lead in Newsreader 200 sits against an 18px subhead in Newsreader 800. Do not use 300, 500, 600 or 700.
- **400 is for running text only,** plus Archivo captions. A 200 weight is too thin to read at 18px or below. 400 never signals importance.
- **To raise emphasis:** change weight first, then jump a full step. Never add 4px.
- **12px is the floor.** **[now]**
- **Tracking:** Pagio -0.05em. Uppercase labels 0.16em. Always in `em`.
- **Measure:** 62ch maximum for reading text, 15ch for headlines.

## 5. Color

One dominant. One accent.

```css
:root {
  --paper: #f4f1ea;   /* DOMINANT: the ground of every page */
  --accent: #ea580c;  /* ACCENT: the only chromatic color in the interface */
}
```

Supporting neutrals, which are not extra colors: `--ink: #1c1a17`, `--muted: #6b675f`, `--hairline: rgba(28, 26, 23, 0.14)`, and the `--paper-*` alphas for use on ink.

**Measured contrast (WCAG AA needs 4.5 for small text, 3.0 for large text and graphics)**

| Pair | Ratio | Allowed |
|---|---|---|
| Ink on paper | 15.39 | Everything |
| Muted on paper | 4.99 | Everything |
| Accent on ink | 4.88 | Everything |
| Accent on paper | 3.16 | Headline size and graphic marks only |
| White or paper on accent | 3.56 / 3.16 | Never for buttons or labels |

- **Small accent text on paper is banned.** Labels are ink or muted. **[now]**
- **Accent fills take ink text,** never white.
- **One accent moment per screen height:** one emphasized headline word, one active state, or one data point.
- **Accent means "look here."** In a chart it marks the single value that matters. Every other value is ink, muted or hairline.
- **Retired:** `--accent-on-dark`, `--card` and `--card-border`. Accent already passes on ink, and panels are paper or ink. Do not bring them back. **[now]**
- **Banned:** purple or indigo gradients on white, and any decorative gradient. Two scrims are allowed: the caption scrim over photos, and the one behind the hero title.
- **Exception:** other colors may appear inside an exhibit whose subject is color: the Safe Passage palette and the Virtual Try-On shade diagram. They never leak into the interface.

## 6. Spacing

- **8px rhythm:** 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160. Use the `--space-*` tokens. **[now]**
- `--space-4` is for optical nudges only, such as the gap between a link and its underline.
- `--space-12` and `--space-20` are retired. **[now]**
- Page bands use the `--space-*` scale. Do not write new `clamp()` values in components.
- Widths: `--container` 1160px, text column 62ch.
- **Space does the grouping.** Space between groups is at least 3x the space inside a group.
- Breakpoints: 720px and 900px only. **[now]**

## 7. Hierarchy and surfaces

- Order of tools: size, weight, space, then a rule line. A box is the last resort.
- Hairlines separate rows and open sections. They do not wrap content on four sides.
- Full-width ink bands: two per page maximum, not counting the footer.
- Corner radius: 0 for images and panels, 999px for pill buttons. **[now]**
- Shadows: none. The code has zero today. Keep it that way. **[now]**
- Layouts are left-aligned and asymmetric. Alternate wide and narrow columns.
- Motion: 150ms color changes on links, plus the hero reveal. Respect `prefers-reduced-motion`. **[now]**
- Every `:hover` style has a matching `:focus-visible` style. **[now]**

## 8. Components

### shadcn/ui primitives available

**None.** Do not import from `@/components/ui`. That path does not exist.

### Shared components

| Component | Import | Key props |
|---|---|---|
| ArrowLink | `@/components/ArrowLink` | `children`, `href?` (omit inside a parent link), `direction?: "forward" \| "back"`, `className?` |
| Figure | `@/components/Figure` | `caption?`, `src?` and `alt?`, or `children`, `className?` |
| Tiles | `@/components/CorporateCase/Tiles` | `Bento`, `Tile` (`label`, `tone`, `cols`, `rows`, `wide`), `Say`, `Screens` (`caption`, `screens`) |
| Exhibits | `@/components/CorporateCase/Exhibits` | the drawn figures of cases 04 to 09 |
| Button | `@/components/Button` | `children`, `href` or `onClick`, `variant?: "solid" \| "outline"`, `ariaLabel?`, `className?` |
| Toast | `@/components/Toast` | `message: { text, duration? } \| null`, `onDismiss`, `className?` (the parent positions it) |
| CopyEmailButton | `@/components/CopyEmailButton` | `email`, `children`, `ariaLabel?`, `className?`, `toastClassName?` |
| Deck | `@/components/Deck` | Default export wraps the slides. Also exports `Slide`, `Half`, `At`, `Painting`, `SelectionBox`, `Thread`, `size()`, `after()` and the `deck` class names. See section 13 |
| ContactSlide | `@/components/ContactSlide` | `config: SiteConfig`, `more: { label, href }` |
| Case kit | `@/components/Case` | `Opening`, `Band`, `Row`, `Col`, `Statement`, `Intro`, `Copy`, `Facts`, `Trio`, `Table`, `Pinned`, `Notes`, `NextCase`, and the `kit` class names. See section 14 |
| Header | `@/components/Header` | `config: SiteConfig` |
| Footer | `@/components/Footer` | `config: SiteConfig` |
| Prose | `@/components/Prose` | `html`, `layout?: "plain" \| "case"`, `className?` |

### Components private to one parent

| Component | Location | Key props |
|---|---|---|
| CaseIndex, TryOn, HubScreen | `app/_components` | none; home slides |
| RecipeCard, BeforeAfter | `app/personal/_components` | none; Personal slides |

### Case pages

Each case is a component named `...Case` that takes no props, with its copy written in. `CorporateCase` is the one exception: it takes a `slug` and reads `components/CorporateCase/cases.tsx`. They are pages, not primitives. Do not import parts of them.

### Type utilities in `app/globals.css`

`.text-display` (Pagio, combine with a size), `.text-hero`, `.text-headline`, `.text-lead` (Newsreader 200 at headline size), `.text-subhead` (Newsreader 800), `.text-body`, `.text-label` (Archivo), `.text-data` (Archivo 400). **[now]**

### Missing primitives

| Need | Today | Rule |
|---|---|---|
| Card | Removed | Use rows and rules. |
| Input, modal | None exist | Do not create them without a real need |

### Reuse rules

1. Before building a screen, list the primitives that apply, with import paths and key props.
2. Build only with those. Flag anything new and say why nothing existing fits.
3. Never write a second version of an existing primitive. Extend it with a prop.
4. Component folders follow `BEST_PRACTICES.md`: `Name/index.tsx` plus `Name/Name.module.css`.

## 9. Forbidden patterns

| Forbidden | Use instead |
|---|---|
| Three rounded cards in a row | Stacked rows: number, claim, evidence |
| Three equal text columns | An asymmetric list with a large figure or number |
| Centered-everything heroes | Left-aligned type with an offset lede |
| 0.1-opacity shadows on everything | No shadows |
| Boxes around text that space could group | Space and one rule line |
| Purple or indigo gradients | Never |
| Empty gray frames with a filename | A real figure or diagram, or no slot |
| Unrelated paintings as case covers | Real work, or a diagram made for that case |

## 10. Images and infographics

- Every figure proves a claim in the text beside it. If it proves nothing, cut it.
- Every figure has an Archivo caption that states the finding: "One project in sixteen is red," not "Dashboard screenshot."
- **Diagrams** use paper, ink, muted and hairline, with accent on one element. Lines are 1px or 2px. Labels are Archivo, 12px or larger as displayed.
- The drawn figures of cases 04 to 09 live in `components/CorporateCase/Exhibits`. Real screens go through `Screens`.
- Build diagrams as inline SVG or components, so text stays sharp and readable by screen readers. Do not bake text into a PNG.
- **Real data only.** Never invent a metric, a user quote or a chart value. A diagram of a process or structure needs no numbers. Mark illustrative values "Illustrative."
- **NDA:** EPAM clients are never named, and no client logo or identifiable screen appears. Phoenix home: no homeowner name, occupation or address.
- Paintings never pass for the work. If one stands in for something, the page says so.
- Every image has alt text that states what it shows. Export at 2x and keep photos under 300 KB.

## 11. Content

- Use real, specific content. No Lorem ipsum, no "Feature one," no "Captures pending" on a public page.
- Labels say something. "How risk actually arrived" is a label. "Overview" is not.
- State what did not ship. The Security and Safe Passage cases already do this well.

## 12. Check before calling a screen done

- [ ] Only the four type steps, and only weights 200, 400 (text) and 800
- [ ] One accent moment per screen height, and no small accent text on paper
- [ ] Spacing uses tokens on the 8px rhythm
- [ ] No forbidden pattern from section 9
- [ ] No duplicated primitive
- [ ] Checked at 375px and 1440px, with keyboard focus visible
- [ ] Every image loads and every caption states a finding
- [ ] `npm run lint` and `npm run build` pass

## 13. Slide pages: Home, Personal, Résumé

Each page is a run of viewport slides, built from `@/components/Deck`. The source is the Figma page "Final".

**Frame**

- A slide is drawn at 1440 x 1024 and fills the window. `--u` is one design pixel. `<At x y w h>` places things in that frame. `fit="art"` keeps proportions, for circles and letters.
- At 1100px and below, or whenever the window is taller than it is wide, the slides stack in normal flow and the `At` coordinates are ignored. There is no scroll lock anywhere. Desktop has proximity snapping only.
- A slide that carries two cases uses `<Half>`, and becomes two screens on a phone.
- The header lies over the slides. Each slide names its header treatment: `ink`, `paper`, `solid` or `clear`. On `clear`, `headerQuery.ts` reads the picture behind the logo and behind the links and picks ink or paper for each, with a soft veil when neither reaches 4.5:1.

**Positions, in design pixels**

- Left and right margin 48. Label line at y 112. Title at y 144.
- Body under a two-line 72 title at y 312, under a two-line 48 title at y 272, under a three-line 48 title at y 320.
- In the lower half of a shared slide: label 552, title 584, body 760.
- 24 between a paragraph and its link.

**Pagio sizes:** 144 covers and names, 96 second covers and big statements, 72 slide titles, 48 case titles. On phones 56 to 60, 40 to 64, 48 and 40. Painted numerals and letters are artwork and sit outside this scale.

**What these pages may do that the others may not**

- Use the larger Pagio sizes above, and the painted letters. Body stays 18px (17px on phones), with a 16px floor. Labels keep the 12px floor.
- Use the public-domain paintings as the ground for interface pieces. The painting is never passed off as the work. If it stands in for something, the slide says so.
- Use motion, once per visit to a slide, to show an idea: a box being drawn, cells filling by risk, a route being traced. Nothing loops.
- An entrance starts when 60% of the slide is on screen and its painting has loaded. It resets once the slide is fully out of sight, so it plays again on the way back.
- The progress line is one element for the whole page. It glides to the scroll position, and the slides pass under it.
- Scrolling away from a cover fades it into the paper.
- `prefers-reduced-motion`, or no JavaScript, shows every slide finished.

**What orange means here:** the interface layer. Selection boxes, pins, routes, threads and the one active value. Plus one line of a title.

**Pictures:** `public/images/deck/`, WebP, under 300 KB each.

**Never:** empty frames waiting for an asset. Leave the slot out until the real file exists.

## 14. Case pages: /work/[slug] and /personal/[slug]

The source is the Figma page "Case studies". All sixteen pages are built from `@/components/Case`.

**Three kinds**

- **01 to 03, featured:** editorial. Large jumps in scale, pictures that bleed, uneven columns. Each has its own module.
- **04 to 09, EPAM:** one quiet grid, in the same order every time. Opening, lead figure, problem, approach, tiles, decisions, screens, outcome, what I learned.
- **Personal:** each page takes its shape from its subject, such as a calendar, a menu or a belt line.

**Grid and spacing:** 12 columns with a 24 gap, and the page gutter on both sides. `Col at` and `span` place a block. At 900px and below every block takes the full width. Bands have 96 above and below on desktop and 64 on a phone (`--case-gap`).

**Type**

| Step | Desktop | Phone | Token |
|---|---|---|---|
| Opening, Pagio | 144 | 56 | `--type-case-opening` |
| Section, Pagio | 96 | 40 | `--type-case` |
| Opening of 04 to 09 and the next case, Pagio | 72 | 40 | `--type-case-small` |
| Statement, Newsreader 200 | 54 | 32 | `--type-statement` |
| Intro, Newsreader 400 | 28 | 22 | `--type-intro` |

Single numerals, formulas and titles cut from a painting are artwork and sit outside this scale.

**Grounds:** paper, sand, tan, stone, linen, ink, slate and olive, set with `tone` on a `Band`. Slate belongs to VMC and olive to Vitality and planting. Do not add a ground for one page.

**Decisions** are told with `Trio`: what I did, why, what it gave up.

**Wide screens on a phone** scroll sideways inside their own box, which takes keyboard focus. Tables stack, and each cell names its column.

**Tiles:** flat blocks on the 12-column grid, 24 apart, in sand, tan, ink or ruled paper. Every tile states a fact or shows a real screen. At 900 and below the grid has two columns; on a phone, one. Charts and flows turn to read down the page instead of shrinking.

**Screens:** cases 04 to 09 show real screens as flattened exports with the client's name, product names and testers' names and faces covered. Never commit an uncovered original. On a phone a desktop screen keeps a readable width and scrolls in its own box, or shows only the part that matters (`focus`).

**Privacy:** no client names in cases 04 to 09, and no staff, client, founder or family names beyond what is published. Prototype data is made up and the page says so. Phoenix never shows an address, a lot, a name or a photo of the real house. The VMC email templates are not ours to show.
