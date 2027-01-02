import type { ReactNode } from "react";
import cx from "classnames";
import { Band, Col, Copy, Facts, Intro, NextCase, Opening, Row, kit } from "@/components/Case";
import Figure from "@/components/Figure";
import { CORPORATE_CASES } from "./cases";
import styles from "./CorporateCase.module.css";

/* Cases 04 to 09 share one plain grid: opening, figure, problem, approach,
   tiles, decisions, screens, outcome. Only the content changes. */

export interface CorporateCaseData {
  number: string;
  meta: string;
  title: string[];
  intro: string;
  facts: { name: string; value: string }[];
  lead: { body: ReactNode; caption: string };
  problem: string[];
  approach: { claim: string; text: string }[];
  /** The drawn tiles after the approach. */
  bento?: ReactNode;
  /** Extra pictures between the tiles and the decisions. */
  detail?: ReactNode;
  decisions: { choice: string; why: string }[];
  /** The screens, or what stands in for them. */
  closing?: ReactNode;
  outcome: string[];
  learned?: string[];
  next: { title: string; href: string };
}

export default function CorporateCase({ slug }: { slug: string }) {
  const entry = CORPORATE_CASES[slug];
  if (!entry) return null;

  return (
    <>
      <article>
        <Opening size="small" meta={`${entry.number} / ${entry.meta}`} title={entry.title} back={{ label: "The archive", href: "/#work" }} className={styles.opening}>
          <Row className={styles.intro}>
            <Col at={1} span={7}>
              <Intro>{entry.intro}</Intro>
            </Col>
          </Row>
          <Facts items={entry.facts} />
        </Opening>

        <Band flush="top">
          <Figure caption={entry.lead.caption}>{entry.lead.body}</Figure>
        </Band>

        <Section title="The problem">
          <Copy>
            {entry.problem.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </Copy>
        </Section>

        <Section title="The approach">
          <ol className={styles.approach}>
            {entry.approach.map((step, index) => (
              <li key={step.claim}>
                <span className={cx("text-data", kit.quiet)} aria-hidden="true">
                  {index + 1}
                </span>
                <h3 className="text-subhead">{step.claim}</h3>
                <p className="text-body">{step.text}</p>
              </li>
            ))}
          </ol>
        </Section>

        {entry.bento && <Band flush="top">{entry.bento}</Band>}
        {entry.detail && <Band flush="top">{entry.detail}</Band>}

        <Section title="Decisions">
          <dl className={styles.decisions}>
            {entry.decisions.map((decision) => (
              <div key={decision.choice}>
                <dt className="text-subhead">{decision.choice}</dt>
                <dd className="text-body">{decision.why}</dd>
              </div>
            ))}
          </dl>
        </Section>

        {entry.closing && <Band flush="top">{entry.closing}</Band>}

        <Section title="The outcome">
          <Copy>
            {entry.outcome.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </Copy>
          {!entry.learned && <Withheld />}
        </Section>

        {entry.learned && (
          <Section title="What I learned">
            <Copy>
              {entry.learned.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </Copy>
            <Withheld />
          </Section>
        )}
      </article>
      <NextCase title={entry.next.title} href={entry.next.href} count={`${entry.number} of 9`} />
    </>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Band flush="top">
      <Row>
        <Col at={1} span={4}>
          <h2 className={cx("text-display", kit.title, kit.titleSmall)}>{title}</h2>
        </Col>
        <Col at={5} span={8}>
          {children}
        </Col>
      </Row>
    </Band>
  );
}

function Withheld() {
  return <p className={cx("text-data", kit.quiet, styles.withheld)}>The client’s name is withheld under NDA.</p>;
}
