import type { CSSProperties } from "react";
import cx from "classnames";
import { Band, Col, Copy, NextCase, Opening, Row, Statement, kit } from "@/components/Case";
import { Painting } from "@/components/Deck";
import styles from "./ClaudeCase.module.css";

const STEPS = [
  { name: "Spec", who: "Me", text: "The plan, by me." },
  { name: "Outline", who: "Me", text: "A very specific markdown file, also by me." },
  { name: "Expand", who: "Claude", text: "Claude builds from the spec." },
  { name: "QA", who: "Me", text: "I go through all of it until it’s specific again." },
];

const CAUGHT = [
  { title: "The cake changed size", text: "The sample cake was one size on the first step and another a few screens later." },
  { title: "It answered for the user", text: "On a blank builder, it suggested parts for flavors nobody had picked." },
  { title: "It sent pictures of screens", text: "The first high-fidelity pass came back as screenshots. I couldn’t edit anything in them." },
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

        <Band title="What QA caught">
          <Row>
            <Col at={1} span={4}>
              <p className={cx("text-display", styles.count)}>45</p>
              <p className="text-body">screens, each at three sizes, for the cake planner in the Mirror Study. I went through all of them.</p>
            </Col>
            <Col at={6} span={7}>
              <ol className={styles.caught}>
                {CAUGHT.map((item) => (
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
                <p>
                  Claude can write around a fact I give it. It can’t make one up.
                </p>
                <p>I’m self-taught at this and still figuring it out. I want to get better at telling when the output is good and when it only looks good.</p>
              </Copy>
            </Col>
          </Row>
        </Band>

        <Band>
          <Row>
            <Col at={1} span={4}>
              <h2 className="text-subhead">What I’m trying next</h2>
            </Col>
            <Col at={5} span={8}>
              <Statement>On the Satisfactory planner I’m finishing the data and the math before I design any screens.</Statement>
            </Col>
          </Row>
        </Band>
      </article>
      <NextCase label="Next" action="See all nine" title="Case studies" href="/#work" count="Personal 7 of 7" />
    </>
  );
}
