# DESIGN.md

Binding design rules for this site. Read this file before every UI task and obey it. If a request conflicts with a rule, name the conflict and get a decision before building.

- **Audited:** `main` at `a094afd`, 2026-12-31.
- **Precedence:** this file governs visual design. `BEST_PRACTICES.md` governs code structure. `CONTENT_GUIDE.md` governs content files.
- **Tags:** **[now]** is already true in the code. **[change]** is a rule the code does not meet yet.

## 1. Direction: editorial

The site is a publication about decisions. Type carries the argument, images are evidence, and rules (lines) separate ideas.

Why it fits:

- The code is already editorial: Pagio headlines, Newsreader text, a warm paper ground, hairline rules, a narrow reading column. **[now]**
- The product is reasoning. The cases are written narratives, and three of the nine have a long-form page or enough copy to become one.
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
| Body | **Newsreader** | 200, 400, 800, plus italics | `--font-serif` | [change] loads 300 to 600 today |
| Mono | **Martian Mono** | 200, 800 | `--font-mono` | [change] new |
| Labels (support) | **Archivo** | 800 | `--font-sans` | [change] loads 400 to 700 today |

**Who does what**

- **Pagio:** page and section headlines. Never below 48px.
- **Newsreader:** everything that is read, including leads and pull quotes.
- **Martian Mono:** anything measured or indexed: figures, years, case numbers, chart axes, hex values, figure captions.
- **Archivo:** navigation, buttons and short uppercase labels. Never sentences.

**Never use:** Inter, Roboto, Open Sans, Arial, Helvetica, system-ui, or `ui-monospace` / Menlo as a chosen face. Fallbacks are the generic `serif`, `sans-serif` and `monospace` keywords only.

**Pagio has one weight.** Never set it to 200 or 800. The browser would fake the bold. Pagio gets contrast from size. The 200 vs 800 contrast comes from Newsreader, Archivo and Martian Mono.

## 4. Type scale

Each step is 3x the one before it. Nothing sits in between.

| Step | Desktop | Mobile (720px and below) | Line height (desktop) | Use |
|---|---|---|---|---|
| Hero | 162px | 64px | 144px | Home headline only, once |
| Headline | 54px | 48px | 56px | Page titles, section headlines, pull quotes, key figures |
| Body | 18px | 16px | 28px | All reading text, leads, card titles |
| Label | 12px | 12px | 16px | Labels, captions, navigation, buttons |

- **Two exceptions to 3x.** Label to body is 1.5x, because 6px text is unreadable. The mobile hero is 64px, because "impossible" at 72px overflows a 375px screen.
- **Hierarchy uses 200 against 800.** A 54px lead in Newsreader 200 sits against an 18px subhead in Newsreader 800. Do not use 300, 500, 600 or 700.
- **400 is for running text only.** Newsreader 200 at 18px is too thin to read. 400 never signals importance.
- **To raise emphasis:** change weight first, then jump a full step. Never add 4px.
- **12px is the floor.** Today the site sets text at 9px, 10px, 10.5px and 11px. **[change]**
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

- **Small accent text on paper is banned.** Every orange eyebrow label on the site fails AA today. Labels become ink or muted. **[change]**
- **Accent fills take ink text,** never white.
- **One accent moment per screen height:** one emphasized headline word, one active state, or one data point.
- **Accent means "look here."** In a chart it marks the single value that matters. Every other value is ink, muted or hairline.
- **Retire** `--accent-on-dark` (#f6803f) and the stray `#C24E2E` in `SecurityCase`. Accent already passes on ink. **[change]**
- **Retire** `--card` and `--card-border`. Panels are paper or ink. **[change]**
- **Banned:** purple or indigo gradients on white, and any decorative gradient. The caption scrim over photos is allowed.
- **Exception:** client brand colors may appear inside an exhibit that documents them, such as the Safe Passage palette. They never leak into the interface.

## 6. Spacing

- **8px rhythm:** 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160. Use the `--space-*` tokens. **[now]**
- `--space-4` is for optical nudges only, such as the gap between a link and its underline.
- Retire `--space-12` and `--space-20`, and raw values such as 14px, 22px and 30px in `CaseNav` and the three hand-built cases. **[change]**
- Page bands use `--hero-gap` and `--section-gap`. Do not write new `clamp()` values in components.
- Widths: `--container` 1160px, `--container-reading` 920px, text column 62ch.
- **Space does the grouping.** Space between groups is at least 3x the space inside a group.
- Breakpoints: 720px and 900px only. Eight different values are in use today. **[change]**

## 7. Hierarchy and surfaces

- Order of tools: size, weight, space, then a rule line. A box is the last resort.
- Hairlines separate rows and open sections. They do not wrap content on four sides.
- Full-width ink bands: two per page maximum, not counting the footer.
- Corner radius: 0 for images and panels, 999px for pill buttons. Retire the 4px radius. **[change]**
- Shadows: none. The code has zero today. Keep it that way. **[now]**
- Layouts are left-aligned and asymmetric. Alternate wide and narrow columns.
- Motion: 150ms color changes on links, plus the hero reveal. Respect `prefers-reduced-motion`. **[change]**
- Every `:hover` style has a matching `:focus-visible` style. **[now]**

## 8. Components

### shadcn/ui primitives available

**None.** Do not import from `@/components/ui`. That path does not exist.

### Shared components

| Component | Import | Key props |
|---|---|---|
| Header | `@/components/Header` | `config: SiteConfig` |
| Footer | `@/components/Footer` | `config: SiteConfig` |
| Hero | `@/components/Hero` | `eyebrow`, `headline`, `lede?`, `ledeVariant?: "plain" \| "divider"`, `size?: "large" \| "compact"`, `showReveal?`, `revealLabel?`, `revealAlign?`, `backHref?`, `backLabel?`, `ledeAside?`, `serifAccent?` |
| CaseFeaturedRow | `@/components/CaseFeaturedRow` | `post`, `reversed`, `index` |
| CaseArchiveRow | `@/components/CaseArchiveRow` | `post` |
| ProjectRow | `@/components/ProjectRow` | `project` (with `html`), `reversed`, `index` |
| CaseMetaBar | `@/components/CaseMetaBar` | `frontmatter: PostFrontmatter` |
| CaseNav | `@/components/CaseNav` | `prevHref`, `prevTitle`, `nextHref`, `nextTitle`, `prevKicker?`, `nextKicker?` |
| OutcomesGrid | `@/components/OutcomesGrid` | `outcomes: CaseOutcome[]` |
| PointOfView | `@/components/PointOfView` | `content: PointOfViewFrontmatter` |
| Prose | `@/components/Prose` | `html`, `variant?: "light" \| "dark"`, `className?` |
| PullQuote | `@/components/PullQuote` | `quote` |

### Components private to one parent

| Component | Location | Key props |
|---|---|---|
| Tag | `components/ProjectRow/Tag.tsx` | `label` ("Live" renders in accent) |
| RoleCard | `app/resume/_components/RoleCard` | `role: ResumeRole` |
| EducationRow | `app/resume/_components/EducationRow` | `item: ResumeEducationItem` |
| SidebarSection | `app/resume/_components/SidebarSection` | `label`, `items: ReactNode[]` |
| ExhibitFrame | inside `components/SafePassageCase/index.tsx` | `exhibit: { src, alt, label }`, `className?` |

### Hand-built case pages

`SecurityCase`, `SafePassageCase` and `CookbookCase` take no props. Their copy is written into the component. They are pages, not primitives. Do not import parts of them.

### Type utilities in `app/globals.css`

`.text-display`, `.text-hero`, `.text-title`, `.text-title-sm`, `.text-serif-xl`, `.text-serif-lg`, `.text-serif-md`, `.text-lede`, `.text-body`, `.text-body-sm`, `.text-eyebrow`, `.text-label`, `.text-meta`. These collapse to the four steps in section 4. **[change]**

### Missing primitives

| Need | Today | Rule |
|---|---|---|
| Button | The pill is written separately in Header, Hero and the résumé page | Extract one `Button` before any new pill is written |
| Text link with arrow | Repeated in CaseFeaturedRow, ProjectRow and the home page | Extract one `ArrowLink` |
| Figure with caption | `ExhibitFrame` is locked inside SafePassageCase | Promote it to a shared `Figure` |
| Card | Exists only in SecurityCase | Do not promote it. Use rows and rules. |
| Input, modal, table | None exist | Do not create them without a real need |

### Reuse rules

1. Before building a screen, list the primitives that apply, with import paths and key props.
2. Build only with those. Flag anything new and say why nothing existing fits.
3. Never write a second version of an existing primitive. Extend it with a prop.
4. Component folders follow `BEST_PRACTICES.md`: `Name/index.tsx` plus `Name/Name.module.css`.

## 9. Forbidden patterns

| Forbidden | Where it exists today | Use instead |
|---|---|---|
| Three rounded cards in a row | "Three moments" in SecurityCase | Stacked rows: number, claim, evidence |
| Three equal text columns | PointOfView, OutcomesGrid, SecurityCase figures | An asymmetric list with a large figure or number |
| Centered-everything heroes | None | Keep left-aligned |
| 0.1-opacity shadows on everything | None | Keep at zero |
| Boxes around text that space could group | White cards in SecurityCase | Space and one rule line |
| Purple or indigo gradients | None | Never |
| Empty gray frames with a filename | Generic case template | A real figure, or remove the slot |
| Unrelated paintings as case covers | VMC, Vitality, the personal projects | Real work, or a diagram made for that case |

## 10. Images and infographics

- Every figure proves a claim in the text beside it. If it proves nothing, cut it.
- Every figure has a mono caption that states the finding: "One project in sixteen is red," not "Dashboard screenshot."
- **Diagrams** use paper, ink, muted and hairline, with accent on one element. Lines are 1px or 2px. Labels are Martian Mono, 12px or larger as displayed.
- Build diagrams as inline SVG or components, so text stays sharp and readable by screen readers. Do not bake text into a PNG.
- **Real data only.** Never invent a metric, a user quote or a chart value. A diagram of a process or structure needs no numbers. Mark illustrative values "Illustrative."
- **NDA:** EPAM clients are never named, and no client logo or identifiable screen appears. Phoenix home: no homeowner name, occupation or address.
- Unsplash art stays in the hero reveal. It does not stand in for work.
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
