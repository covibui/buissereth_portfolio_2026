/**
 * Content-layer types — the single source of truth for every frontmatter
 * shape in this project. Parsing utilities (lib/content.ts, lib/validators.ts)
 * and the components/pages that render content both import from here, so a
 * field added here is the only place a new field needs to be declared.
 */

export interface NavLink {
  label: string;
  href: string;
}

/** Footer links have the same shape as nav links. */
export type FooterLink = NavLink;

export interface FooterConfig {
  cta: {
    label: string;
    headline: string;
  };
  links: FooterLink[];
}

/** content/config/site.yaml — global site identity, navigation, and footer copy. */
export interface SiteConfig {
  name: string;
  discipline: string;
  email: string;
  phone?: string;
  location?: string;
  /** Default document <title> / description, used by the root layout. */
  siteTitle: string;
  siteDescription: string;
  nav: NavLink[];
  footer: FooterConfig;
}

/** Frontmatter of the slide pages (home, personal). Their copy lives with the slides. */
export interface PageFrontmatter {
  title: string;
  description: string;
}

/** content/pages/point-of-view.md: the three principles on the home slide "Point of view". */
export interface PointOfViewPrinciple {
  title: string;
  body: string;
}

export interface PointOfViewFrontmatter {
  principles: PointOfViewPrinciple[];
}

export interface CaseOutcome {
  label: string;
  description: string;
}

/** content/posts/*.md — a work case study. */
export interface PostFrontmatter {
  title: string;
  /** Public URL segment (/work/<slug>). Defaults to the filename when absent.
     Set explicitly so a file can be renamed without changing a live URL. */
  slug?: string;
  /** Anonymized client/industry descriptor — never a real name under NDA. */
  client: string;
  year: string;
  disciplines: string[];
  /** One-line summary shown in list/card views. */
  summary: string;
  /** Display + sort order, also used for the "01 —" style index label. */
  order: number;
  /** true = shown in the "Live & Ongoing" featured strip; false = compact archive row. */
  featured: boolean;
  /**
   * Real cover photo for the featured-case rows, as a path under /public
   * (e.g. "/images/work/<slug>/hero.png"). When set it replaces the case
   * diagram; when absent the row shows the one in components/CaseDiagram.
   */
  cover?: string;
  /** Alt text for `cover`. Required whenever `cover` is set — the image carries meaning in the row. */
  coverAlt?: string;
  liveUrl?: string;
  pullQuote?: string;
  outcomes?: CaseOutcome[];
}

/** content/personal-projects/*.md — an "off the clock" project. */
export interface ProjectFrontmatter {
  title: string;
  /** Stable identifier, independent of the filename. See PostFrontmatter.slug. */
  slug?: string;
  order: number;
  category: string;
  tags: string[];
  /**
   * Real cover art for the project row, as a path under /public. Without it
   * the row shows a CaseDiagram for the slug, or runs as type alone.
   */
  image?: string;
  liveUrl?: string;
  /**
   * Destination for the "Read the case →" CTA. Doubles as the publish switch:
   * getAllProjects only returns projects that set it, so a project with no case
   * page yet is kept out of the index rather than shown as a card that goes
   * nowhere. Set it once the page exists.
   */
  caseHref?: string;
}

export interface ResumeContact {
  email: string;
  phone?: string;
  location?: string;
  /** Full LinkedIn profile URL. */
  linkedin?: string;
  note?: string;
}

export interface ResumeRole {
  title: string;
  company: string;
  dates: string;
  bullets: string[];
}

export interface ResumeSkillGroup {
  label: string;
  items: string[];
}

export interface ResumeEducationItem {
  title: string;
  place: string;
  year: string;
}

/**
 * content/pages/resume.md — kept distinct from PageFrontmatter because it's
 * almost entirely structured data (roles, education, contact) rather than
 * free-form prose.
 */
export interface ResumeFrontmatter {
  title: string;
  description: string;
  eyebrow: string;
  name: string;
  downloadCtaLabel: string;
  downloadHref: string;
  contact: ResumeContact;
  skills: ResumeSkillGroup[];
  roles: ResumeRole[];
  education: ResumeEducationItem[];
}

/** A parsed content file: frontmatter + raw markdown body.
   `slug` is the public route segment; `fileId` is the name on disk. They are
   allowed to differ — see the header comment in lib/content.ts. */
export interface ContentEntry<T> {
  slug: string;
  fileId: string;
  frontmatter: T;
  content: string;
}
