# DESIGN.md

Binding design rules for this site. Read this file before every UI task and obey it. If a request conflicts with a rule, name the conflict and get a decision before building.

- **Audited:** `main` at `a094afd`, 2026-12-31. Status tags updated after the redesign the same day.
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
| Body | **Newsreader** | 200, 400, 800, plus 200 and 400 italics | `--font-serif` | [now] |
| Mono | **Martian Mono** | 200, 400, 800 | `--font-mono` | [now] |
| Labels (support) | **Archivo** | 800 | `--font-sans` | [now] |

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
| Hero | 162px | 64px | 144px | One h1 per page, 45 characters or fewer: home, résumé, and the three hand-built cases |
| Headline | 54px | 48px | 56px | Page titles, section headlines, pull quotes, key figures |
| Body | 18px | 16px | 28px | All reading text, leads, card titles |
| Label | 12px | 12px | 16px | Labels, captions, navigation, buttons |

- **Two exceptions to 3x.** Label to body is 1.5x, because 6px text is unreadable. The mobile hero is 64px, because "impossible" at 72px overflows a 375px screen.
- **Hierarchy uses 200 against 800.** A 54px lead in Newsreader 200 sits against an 18px subhead in Newsreader 800. Do not use 300, 500, 600 or 700.
- **400 is for running text only,** including mono captions. A 200 weight is too thin to read at 18px or below. 400 never signals importance.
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
- Page bands use `--hero-gap` and `--section-gap`. Do not write new `clamp()` values in components.
- Widths: `--container` 1160px, `--container-reading` 920px, text column 62ch.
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
| CaseDiagram | `@/components/CaseDiagram` | `slug`, `decorative?`; also exports `hasDiagram(slug)` and `diagramCaption(slug)` |
| Button | `@/components/Button` | `children`, `href` or `onClick`, `variant?: "solid" \| "outline"`, `ariaLabel?`, `className?` |
| Toast | `@/components/Toast` | `message: { text, duration? } \| null`, `onDismiss`, `className?` (the parent positions it) |
| Header | `@/components/Header` | `config: SiteConfig` |
| Footer | `@/components/Footer` | `config: SiteConfig` |
| Hero | `@/components/Hero` | `eyebrow`, `headline`, `lede?`, `ledeVariant?: "plain" \| "divider"`, `size?: "large" \| "compact"`, `showReveal?`, `revealLabel?`, `revealAlign?`, `backHref?`, `backLabel?`, `ledeAside?`, `serifAccent?` |
| CaseFeaturedRow | `@/components/CaseFeaturedRow` | `post`, `reversed` |
| CaseArchiveRow | `@/components/CaseArchiveRow` | `post` |
| ProjectRow | `@/components/ProjectRow` | `project` (with `html`), `reversed` |
| CaseMetaBar | `@/components/CaseMetaBar` | `frontmatter: PostFrontmatter` |
| CaseNav | `@/components/CaseNav` | `prevHref`, `prevTitle`, `nextHref`, `nextTitle`, `prevKicker?`, `nextKicker?` |
| OutcomesGrid | `@/components/OutcomesGrid` | `outcomes: CaseOutcome[]` |
| PointOfView | `@/components/PointOfView` | `content: PointOfViewFrontmatter` |
| Prose | `@/components/Prose` | `html`, `layout?: "plain" \| "case"`, `className?` |
| PullQuote | `@/components/PullQuote` | `quote` |

### Components private to one parent

| Component | Location | Key props |
|---|---|---|
| Tag | `components/ProjectRow/Tag.tsx` | `label` ("Live" renders in accent) |
| RoleCard | `app/resume/_components/RoleCard` | `role: ResumeRole` |
| EducationRow | `app/resume/_components/EducationRow` | `item: ResumeEducationItem` |
| SidebarSection | `app/resume/_components/SidebarSection` | `label`, `items: ReactNode[]` |

### Hand-built case pages

`SecurityCase`, `SafePassageCase` and `CookbookCase` take no props. Their copy is written into the component. They are pages, not primitives. Do not import parts of them.

### Type utilities in `app/globals.css`

`.text-display` (Pagio, combine with a size), `.text-hero`, `.text-headline`, `.text-lead` (Newsreader 200 at headline size), `.text-subhead` (Newsreader 800), `.text-body`, `.text-label` (Archivo), `.text-data` (Martian Mono). **[now]**

### Missing primitives

| Need | Today | Rule |
|---|---|---|
| Card | Removed | Use rows and rules. |
| Input, modal, table | None exist | Do not create them without a real need |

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
- Every figure has a mono caption that states the finding: "One project in sixteen is red," not "Dashboard screenshot."
- **Diagrams** use paper, ink, muted and hairline, with accent on one element. Lines are 1px or 2px. Labels are Martian Mono, 12px or larger as displayed.
- Diagrams for cases without publishable screens live in `components/CaseDiagram`, keyed by slug. Set `cover` on a case to replace its diagram with real art.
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
