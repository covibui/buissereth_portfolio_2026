import type { Metadata } from "next";
import cx from "classnames";
import ArrowLink from "@/components/ArrowLink";
import Button from "@/components/Button";
import CopyEmailButton from "@/components/CopyEmailButton";
import Deck, { At, Painting, Slide, Thread, after, deck, size } from "@/components/Deck";
import Prose from "@/components/Prose";
import { getResumePage } from "@/lib/pages";
import type { ResumeRole } from "@/lib/types";
import styles from "./page.module.css";

export async function generateMetadata(): Promise<Metadata> {
  const { frontmatter } = await getResumePage();
  return { title: frontmatter.title, description: frontmatter.description };
}

const headline = cx(deck.type, deck.display);

/** Two roles to a slide, newest first. */
const CHAPTERS = [
  { word: "Now", art: "now" },
  { word: "Then", art: "then" },
  { word: "First", art: "first" },
];

export default async function ResumePage() {
  const { frontmatter, html } = await getResumePage();
  const { contact, roles, education, skills } = frontmatter;

  const download = (
    <Button href={frontmatter.downloadHref} variant="solid" className={styles.pill}>
      {frontmatter.downloadCtaLabel}
    </Button>
  );

  return (
    <Deck>
      <Slide id="cover" label={frontmatter.name} header="solid" className={styles.cover}>
        <At x={0} y={64} w={1440} h={736} className={cx(deck.bleed, styles.coverArt)}>
          <Painting src="resume-cover" eager focus="60% 45%" />
        </At>
        <At x={48} y={112} w={400}>
          <p className={cx(deck.small, deck.strong)}>
            Résumé
            <br />
            {frontmatter.eyebrow}
          </p>
        </At>
        <At x={48} y={176} w={1200} className={styles.coverTitle}>
          <h1 className={cx(headline, styles.name)} style={size(144, 56, 0.95)}>
            {frontmatter.name}
          </h1>
        </At>
        <At x={792} y={724} w={600} className={cx(deck.end, styles.download)}>
          {download}
        </At>
        <At x={48} y={832} w={1344}>
          <p className={cx(deck.type, deck.light)} style={size(54, 32)}>
            5+ years across enterprise consulting and small business work.
          </p>
        </At>
      </Slide>

      <Slide id="short-version" label="The short version" className={styles.short}>
        <At x={48} y={144} w={540}>
          <h2 className={headline} style={size(72, 48, 1)}>
            <span className={deck.line}>The short</span>
            <span className={cx(deck.line, deck.accent)}>version</span>
          </h2>
        </At>
        <At x={48} y={312} w={490}>
          <Prose html={html} className={cx(deck.body, styles.summary)} />
        </At>
        <At x={48} y={690} w={456} h={214} className={deck.deskOnly}>
          <Painting src="resume-short" />
        </At>
        <At x={600} y={0} w={1} h={848} className={deck.deskOnly} aria-hidden>
          <Thread viewBox="0 0 1 832" seconds={2.2} delay={200} d="M0 0V832" />
        </At>
        <At x={592} y={112} w={800} h={792} className={styles.timelineBox}>
          <ol className={styles.timeline}>
            {roles.map((role, index) => (
              <TimelineRow
                key={`${role.title}-${role.company}`}
                title={role.title}
                place={companyName(role)}
                when={range(role.dates)}
                current={role.dates.includes("Present")}
                delay={300 + index * 280}
              />
            ))}
            {education.map((item) => (
              <TimelineRow key={item.title} title={item.title.split(",")[0] ?? item.title} place={item.place} when={range(item.year)} delay={300 + roles.length * 280} />
            ))}
          </ol>
        </At>
      </Slide>

      {CHAPTERS.map((chapter, index) => (
        <Slide key={chapter.word} id={chapter.word.toLowerCase()} label={`Experience: ${chapter.word}`} className={styles.chapter}>
          <At x={48} y={112} w={1300}>
            <h2
              className={cx(headline, styles.word)}
              style={{ ...size(288, 112), backgroundImage: `url(/images/deck/${chapter.art}.webp)` }}
            >
              {chapter.word}
            </h2>
          </At>
          {roles.slice(index * 2, index * 2 + 2).map((role, column) => (
            <At key={`${role.title}-${role.company}`} x={column === 0 ? 48 : 744} y={400} w={648} enter="rise" delay={150 + column * 150}>
              <RoleColumn role={role} />
            </At>
          ))}
        </Slide>
      ))}

      <Slide id="skills" label="Skills and education" ground="ink" className={styles.skills}>
        <At x={800} y={72} w={592} h={430} fit="art" className={styles.parrot} aria-hidden>
          <Painting src="parrot" />
        </At>
        <At x={48} y={144} w={760}>
          <h2 className={headline} style={size(72, 48, 1)}>
            <span className={deck.line}>What I</span>
            <span className={cx(deck.line, deck.accent)}>work with</span>
          </h2>
        </At>
        <At x={48} y={520} w={1344}>
          <div className={styles.groups}>
            {skills.map((group) => (
              <section key={group.label}>
                <h3 className={styles.h3}>{group.label}</h3>
                <ul className={deck.body}>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            ))}
            <section>
              <h3 className={styles.h3}>Education</h3>
              {education.map((item) => (
                <p key={item.title} className={deck.body}>
                  {item.title}
                  <br />
                  {item.place}
                  <br />
                  {range(item.year)}
                </p>
              ))}
            </section>
          </div>
        </At>
        <At x={48} y={890} w={1344} className={styles.actions}>
          {download}
          <span className={styles.copy}>
            <CopyEmailButton email={contact.email} className={styles.pill} toastClassName={styles.toast}>
              Copy {contact.email}
            </CopyEmailButton>
          </span>
          <span className={styles.contact}>
            {contact.linkedin && <ArrowLink href={contact.linkedin}>LinkedIn</ArrowLink>}
            {contact.phone && (
              <a href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`} className={cx(deck.small, styles.phone)}>
                {contact.phone}
              </a>
            )}
          </span>
        </At>
      </Slide>
    </Deck>
  );
}

/** "Jun 2026 — Present" in the content file reads "Jun 2026 to Present" on the slides. */
function range(dates: string): string {
  return dates.replace(/\s*—\s*/, " to ");
}

function companyName(role: ResumeRole): string {
  return role.company.replace(/\s*·.*$/, "");
}

function TimelineRow({ title, place, when, current, delay }: { title: string; place: string; when: string; current?: boolean; delay: number }) {
  return (
    <li className={deck.fade} style={after(delay)}>
      <i className={cx(styles.dot, current && styles.dotNow)} aria-hidden="true" />
      <h3 className={styles.h3}>{title}</h3>
      <p className={deck.body}>{place}</p>
      <p className={cx(deck.small, deck.muted, styles.when)}>{when}</p>
    </li>
  );
}

function RoleColumn({ role }: { role: ResumeRole }) {
  return (
    <>
      <h3 className={styles.h3}>{role.title}</h3>
      <p className={cx(deck.small, deck.muted, styles.place)}>
        {role.company.replace(/\s*·\s*/, ", ")}&ensp;/&ensp;{range(role.dates)}
      </p>
      <ul className={cx(deck.body, styles.bullets)}>
        {role.bullets.map((bullet) => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>
    </>
  );
}
