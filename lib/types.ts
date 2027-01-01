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

/** content/posts/*.md: the title, link and description of a work case. */
export interface PostFrontmatter {
  title: string;
  /** Public URL segment (/work/<slug>). Defaults to the filename when absent.
     Set explicitly so a file can be renamed without changing a live URL. */
  slug?: string;
  /** Anonymized client or industry. Never a real name under NDA. */
  client: string;
  year: string;
  disciplines: string[];
  /** One line, used as the page description. */
  summary: string;
  order: number;
  featured: boolean;
}

/** content/personal-projects/*.md: the title, link and description of a personal project. */
export interface ProjectFrontmatter {
  title: string;
  slug?: string;
  order: number;
  category: string;
  tags: string[];
  summary: string;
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
