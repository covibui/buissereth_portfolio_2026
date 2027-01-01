import type { Metadata } from "next";
import type { ReactElement } from "react";
import { notFound } from "next/navigation";
import ArrowLink from "@/components/ArrowLink";
import CaseDiagram, { diagramCaption, hasDiagram } from "@/components/CaseDiagram";
import Figure from "@/components/Figure";
import Prose from "@/components/Prose";
import CaseMetaBar from "@/components/CaseMetaBar";
import OutcomesGrid from "@/components/OutcomesGrid";
import PullQuote from "@/components/PullQuote";
import SecurityCase from "@/components/SecurityCase";
import SafePassageCase from "@/components/SafePassageCase";
import CaseNav from "@/components/CaseNav";
import { getSiteConfig } from "@/lib/config";
import { getAllPostSlugs, getNextPost, getPost, getPrevPost } from "@/lib/posts";
import styles from "./page.module.css";

/** Cases with a hand-built editorial layout that bypasses the generic template. */
const BESPOKE_CASES: Record<string, () => ReactElement> = {
  "security-assessment-tool": () => <SecurityCase />,
  "dine-safe-passage": () => <SafePassageCase />,
};

export function generateStaticParams(): Array<{ slug: string }> {
  return getAllPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  try {
    const { frontmatter } = await getPost(slug);
    return { title: `${frontmatter.title} — ${getSiteConfig().name}`, description: frontmatter.summary };
  } catch {
    return { title: "Case not found" };
  }
}

export default async function CasePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  const entry = await getPost(slug).catch(() => null);
  if (!entry) {
    notFound();
  }

  const bespoke = BESPOKE_CASES[slug];
  if (bespoke) {
    return bespoke();
  }

  const { frontmatter, html } = entry;
  const next = getNextPost(frontmatter.order);
  const prev = getPrevPost(frontmatter.order);

  return (
    <>
      <article>
        <header className={styles.header}>
          <ArrowLink href="/#work" direction="back" className={styles.back}>
            The archive
          </ArrowLink>
          <p className={`text-data ${styles.index}`}>
            Case {String(frontmatter.order).padStart(2, "0")} / {frontmatter.disciplines[0]} / {frontmatter.year}
          </p>
          <h1 className={`text-display text-headline ${styles.title}`}>{frontmatter.title}</h1>
          <p className={`text-body ${styles.lede}`}>{frontmatter.summary}</p>
        </header>

        <div className={styles.metaWrap}>
          <CaseMetaBar frontmatter={frontmatter} />
        </div>

        {hasDiagram(slug) && (
          <Figure className={styles.lead} caption={diagramCaption(slug)}>
            <CaseDiagram slug={slug} />
          </Figure>
        )}

        <div className={styles.body}>
          <Prose html={html} layout="case" />
        </div>

        {frontmatter.pullQuote && (
          <div className={styles.quoteWrap}>
            <PullQuote quote={frontmatter.pullQuote} />
          </div>
        )}

        {frontmatter.outcomes && frontmatter.outcomes.length > 0 && (
          <div className={styles.outcomesWrap}>
            <OutcomesGrid outcomes={frontmatter.outcomes} />
          </div>
        )}
      </article>

      <CaseNav
        prevHref={`/work/${prev.slug}`}
        prevTitle={prev.frontmatter.title}
        nextHref={`/work/${next.slug}`}
        nextTitle={next.frontmatter.title}
      />
    </>
  );
}
