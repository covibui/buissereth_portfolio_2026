import type { Metadata } from "next";
import Button from "@/components/Button";
import Prose from "@/components/Prose";
import { getResumePage } from "@/lib/pages";
import EducationRow from "./_components/EducationRow";
import RoleCard from "./_components/RoleCard";
import SidebarSection from "./_components/SidebarSection";
import styles from "./page.module.css";

export async function generateMetadata(): Promise<Metadata> {
  const { frontmatter } = await getResumePage();
  return { title: frontmatter.title, description: frontmatter.description };
}

export default async function ResumePage() {
  const page = await getResumePage();
  const { frontmatter } = page;
  const { contact } = frontmatter;

  const contactItems = [
    <a key="email" href={`mailto:${contact.email}`} className={styles.contactLink}>
      {contact.email}
    </a>,
    contact.phone,
    contact.location,
    contact.linkedin ? (
      <a key="linkedin" href={contact.linkedin} className={styles.contactLink}>
        LinkedIn
      </a>
    ) : null,
    contact.note ? (
      <span key="note" className={styles.note}>
        {contact.note}
      </span>
    ) : null,
  ].filter(Boolean);

  return (
    <>
      <section className={styles.intro}>
        <div className={styles.introTop}>
          <p className={`text-label ${styles.eyebrow}`}>{frontmatter.eyebrow}</p>
          <Button href={frontmatter.downloadHref} variant="solid">
            {frontmatter.downloadCtaLabel}
          </Button>
        </div>
        <h1 className={`text-display text-hero ${styles.name}`}>{frontmatter.name}</h1>
        <Prose html={page.html} className={styles.summary} />
      </section>

      <section className={styles.content}>
        <aside className={styles.sidebar}>
          <SidebarSection label="Contact" items={contactItems} />
          {frontmatter.skills.map((group) => (
            <SidebarSection key={group.label} label={group.label} items={group.items} />
          ))}
        </aside>

        <div className={styles.main}>
          <h2 className={`text-label ${styles.sectionTitle}`}>Experience</h2>
          {frontmatter.roles.map((role) => (
            <RoleCard key={`${role.company}-${role.dates}`} role={role} />
          ))}

          <h2 className={`text-label ${styles.sectionTitle} ${styles.sectionTitleSpaced}`}>Education</h2>
          {frontmatter.education.map((item) => (
            <EducationRow key={item.title} item={item} />
          ))}
        </div>
      </section>
    </>
  );
}
