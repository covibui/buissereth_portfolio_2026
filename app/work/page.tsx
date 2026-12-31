import type { Metadata } from "next";
import Hero from "@/components/Hero";
import CaseFeaturedRow from "@/components/CaseFeaturedRow";
import CaseArchiveRow from "@/components/CaseArchiveRow";
import PointOfView from "@/components/PointOfView";
import { getWorkPage, getWorkPointOfView } from "@/lib/pages";
import { getArchivePosts, getFeaturedPosts } from "@/lib/posts";
import styles from "./page.module.css";

export async function generateMetadata(): Promise<Metadata> {
  const { frontmatter } = await getWorkPage();
  return { title: frontmatter.title, description: frontmatter.description };
}

export default async function WorkPage() {
  const [page, pov] = await Promise.all([getWorkPage(), getWorkPointOfView()]);
  const featured = getFeaturedPosts();
  const archive = getArchivePosts();

  return (
    <>
      <Hero
        eyebrow={page.frontmatter.eyebrow}
        headline={page.frontmatter.heroHeadline}
        lede={page.frontmatter.heroLede}
        showReveal={page.frontmatter.showHeroReveal ?? true}
        revealLabel={page.frontmatter.heroRevealLabel}
        revealAlign={page.frontmatter.heroRevealAlign}
      />

      <section className={styles.index}>
        <h2 className={`text-label ${styles.sectionHeader}`}>Live &amp; ongoing</h2>
        {featured.map((post, index) => (
          <CaseFeaturedRow key={post.slug} post={post} reversed={index % 2 === 1} />
        ))}
      </section>

      <PointOfView content={pov.frontmatter} />

      <section className={styles.archive}>
        <h2 className={`text-label ${styles.sectionHeader}`}>Enterprise work, EPAM 2021&ndash;2023</h2>
        {archive.map((post) => (
          <CaseArchiveRow key={post.slug} post={post} />
        ))}
      </section>
    </>
  );
}
