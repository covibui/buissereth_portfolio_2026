import type { CSSProperties } from "react";
import cx from "classnames";
import ArrowLink from "@/components/ArrowLink";
import { Band, Col, Copy, Intro, NextCase, Opening, Row, Statement, kit } from "@/components/Case";
import { Painting } from "@/components/Deck";
import styles from "./ClaudeCase.module.css";

const STEPS = [
  { name: "Spec", who: "Me", text: "The plan, by me." },
  { name: "Outline", who: "Me", text: "A very specific markdown file, also by me." },
  { name: "Expand", who: "Claude", text: "Claude builds from the spec." },
  { name: "QA", who: "Me", text: "I go through all of it until it’s specific again." },
];

const PLANNER = [
  { title: "What I gave it", text: "My planning sheet, my calculator links, the board where I sketched the factories, and the data file from the game." },
  { title: "What it wrote", text: "A statement of work, a roadmap, a checklist, a build specification and the discovery notes." },
  { title: "What it found", text: "My sheet had the wrong screw recipe on it, and the concrete plan had left out the water." },
];

export default function ClaudeCase() {
  return (
    <>
      <article>
        <Opening meta="Personal / Method / Ongoing" title={["Claude is my", "junior designer."]} back={{ label: "Personal work", href: "/personal" }} className={kit.flushBottom}>
          <p className={cx("text-body", styles.lede)}>
            It works fast, but it needs supervision. The first wireframes were slop. This is how the workflow changed.
          </p>
        </Opening>
        <div className={styles.art}>
          <Painting src="claude" eager />
        </div>

        <Band>
          <Row>
            <Col at={1} span={7}>
              <Statement as="h2">I used to go from sketch to low fidelity, to high fidelity, to code.</Statement>
            </Col>
            <Col at={8} span={5}>
              <Copy>
                <p>
                  I still start on paper, but the steps after that are different now. My first attempt was to send prompts straight into a design file, and it
                  came back bare.
                </p>
                <p>After that I started writing specs before asking for any screens.</p>
              </Copy>
            </Col>
          </Row>
        </Band>

        <Band title="The workflow" tone="stone">
          <ol className={styles.steps}>
            {STEPS.map((step, index) => (
              <li key={step.name} style={{ "--step": index } as CSSProperties}>
                <h3 className="text-display">{step.name}</h3>
                <p className="text-body">{step.text}</p>
                <p className={cx("text-data", kit.quiet)}>{step.who}</p>
              </li>
            ))}
          </ol>
          <p className={cx("text-body", styles.under)}>
            I do three of the four steps. Claude’s step is the fastest, but the result is only as good as the spec I give it.
          </p>
        </Band>

        <Band title="Where I’m using it">
          <Row>
            <Col at={1} span={4}>
              <Copy>
                <Intro>I use it for everything, especially grunt work.</Intro>
                <p>I try not to rely on it too much, so I keep my skills sharp.</p>
              </Copy>
            </Col>
            <Col at={6} span={7}>
              <ol className={styles.caught}>
                {PLANNER.map((item) => (
                  <li key={item.title}>
                    <h3 className={kit.intro}>{item.title}</h3>
                    <p className="text-body">{item.text}</p>
                  </li>
                ))}
              </ol>
            </Col>
          </Row>
        </Band>

        <Band tone="ink">
          <Row>
            <Col at={1} span={9}>
              <Statement as="h2" className={styles.big}>
                I supply the facts and I make the corrections.
              </Statement>
            </Col>
            <Col at={7} span={6}>
              <Copy>
                <p>I’m self-taught at this and still figuring it out. I want to get better at telling when the output is good and when it only looks good.</p>
              </Copy>
            </Col>
          </Row>
        </Band>

        <Band title="What I’m doing next" tone="tan">
          <Row>
            <Col at={1} span={7}>
              <Statement>An LLM app that makes interactive 3D plans for Satisfactory.</Statement>
            </Col>
            <Col at={9} span={4}>
              <Copy>
                <p>
                  Satisfactory is a game about building factories. I want to type in what a factory has to make and get back a 3D plan that I can
                  turn around and edit.
                </p>
                <p>I’m finishing the data and the math first, and the screens come after that.</p>
              </Copy>
              <p className={styles.link}>
                <ArrowLink href="/personal/satisfactory-factory-planning">Satisfactory planner</ArrowLink>
              </p>
            </Col>
          </Row>
        </Band>
      </article>
      <NextCase label="Next" action="See all nine" title="Case studies" href="/#work" count="Personal 7 of 7" />
    </>
  );
}
