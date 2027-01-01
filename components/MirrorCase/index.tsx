import cx from "classnames";
import { Band, Col, Copy, NextCase, Opening, Row, Statement, kit } from "@/components/Case";
import { Painting } from "@/components/Deck";
import styles from "./MirrorCase.module.css";

const ROUNDS = [
  { name: "An interview about the problem", text: "The problems were trust, quantities and timing." },
  { name: "A check of 14 assumptions", text: "Ten were right. The other four changed the order of the questions." },
  { name: "Synthesis and a design review", text: "A persona, a journey and nine written decisions. The review amended two of them." },
  { name: "New wireframes", text: "Every screen was rebuilt against the decisions from round 3." },
  {
    name: "A usability test",
    text: "Mean ease came out at 4.7 of 7. Only one answer in five was clear about where the baking advice came from. I had tested features one at a time, when a person bakes one cake from start to finish.",
  },
  { name: "The same app, told as a story", text: "I rewrote the tasks as one cake in six acts. Every act scored 7 of 7, and the sources were clear five times out of five." },
  { name: "The first outside tester", text: "They sorted all five sources correctly, then gave up on logging the bake. Ease was 5.7 of 7." },
  { name: "The second outside tester", text: "They only finished with help, and editing a recipe failed again. I stopped testing after this one." },
];

const BEFORE = ["Shape", "Flavor", "Components"];
const AFTER = ["Type of cake", "Size and servings", "Flavors", "What goes inside"];

export default function MirrorCase() {
  return (
    <>
      <article>
        <Opening meta="Personal / App and method / 2026" title={["I was my own", "test subject."]} back={{ label: "Personal work", href: "/personal" }} className={styles.opening}>
          <p className={cx("text-body", styles.lede)}>
            I designed and built a cake planner, then tested it for eight rounds. I was the tester for the first six. Before each round I wrote down
            what I expected, then compared it with what happened.
          </p>
          <div className={styles.disc} aria-hidden="true">
            <Painting src="mirror" eager />
          </div>
        </Opening>

        <Band title="Eight rounds">
          <ol className={styles.rounds}>
            {ROUNDS.map((round, index) => (
              <li key={round.name}>
                <span className={cx("text-display", styles.number)} aria-hidden="true">
                  {index + 1}
                </span>
                <h3 className={kit.intro}>{round.name}</h3>
                <p className="text-body">{round.text}</p>
                <p className={cx("text-data", kit.quiet)}>Tested by {index < 6 ? "me" : "someone else"}</p>
              </li>
            ))}
          </ol>
        </Band>

        <Band tone="sand">
          <Row>
            <Col at={1} span={6}>
              <div className={styles.grid} role="img" aria-label="Fourteen assumptions. Ten were right, four were wrong.">
                {Array.from({ length: 14 }, (_, index) => (
                  <i key={index} className={cx(index >= 10 && styles.failed)} />
                ))}
              </div>
            </Col>
            <Col at={8} span={5} className={styles.low}>
              <Statement as="h2">I was right about ten of the fourteen.</Statement>
              <p className={cx("text-body", styles.after)}>
                The other four had put the questions in the wrong order. I had started with how
                the cake looks. A person planning one starts with what it is and how many people it has to feed.
              </p>
            </Col>
          </Row>
        </Band>

        <Band title="The order changed">
          <Flow label="Before" steps={BEFORE} />
          <Flow label="After" steps={AFTER} changed />
          <p className={cx("text-body", styles.after)}>
            Size comes early now, because every quantity after it depends on the answer.
          </p>
        </Band>

        <Band tone="ink">
          <blockquote className={cx(kit.statement, styles.quote)}>“A 6 out of 7 in usability that needed hand-holding is not a 6.”</blockquote>
          <p className={cx("text-data", kit.quiet, styles.after)}>My note on round 8. The tester needed help, so I didn’t count the score.</p>
        </Band>

        <Band title="Fixing the test">
          <Row>
            <Col at={1} span={6}>
              <Statement>Some of the problems came from the way I asked, and had nothing to do with the app.</Statement>
            </Col>
            <Col at={8} span={5}>
              <ul className={cx("text-body", styles.fixes)}>
                <li>Stop screens between tasks, so nobody runs ahead of the question.</li>
                <li>Two questions after each task. There had been seven.</li>
                <li>Open questions, so people can say something I didn’t think of.</li>
                <li>“Only with help” as an answer, since yes and no didn’t cover it.</li>
              </ul>
            </Col>
          </Row>
        </Band>

        <Band title="What I’d do differently" tone="tan">
          <Row>
            <Col at={1} span={5}>
              <Statement>Bring in other people earlier.</Statement>
            </Col>
            <Col at={7} span={6}>
              <Copy>
                <p>
                  Testing on myself helped me check my own assumptions, but it couldn’t show me where somebody else gets stuck. The first outside tester sorted every source correctly and still gave up on logging the bake.
                </p>
                <p>
                  I’d also fix the test before the app, and I’d stop patching recipe editing after it failed the second time. It needed a new design,
                  and I kept adjusting the old one.
                </p>
              </Copy>
            </Col>
          </Row>
        </Band>
      </article>
      <NextCase title="Designing with Claude" href="/personal/designing-with-ai" count="Personal 6 of 7" />
    </>
  );
}

function Flow({ label, steps, changed }: { label: string; steps: string[]; changed?: boolean }) {
  return (
    <div className={cx(styles.flow, changed && styles.changed)}>
      <h3 className={cx("text-data", kit.quiet)}>{label}</h3>
      <ol className={kit.statement}>
        {steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
    </div>
  );
}
