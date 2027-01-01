import cx from "classnames";
import { Band, Col, Copy, NextCase, Opening, Row, Statement, Table, kit } from "@/components/Case";
import { Painting } from "@/components/Deck";
import styles from "./SatisfactoryCase.module.css";

/* Narrated by ADA, the in-game assistant. The numbers are from Bri's planning files. */

const COUNTS = [
  { value: "195", name: "Items" },
  { value: "291", name: "Recipes" },
  { value: "459", name: "Resource nodes" },
];

const TOOLS = [
  { name: "An online calculator", does: "Knows the ratios.", misses: "Does not know where anything is." },
  { name: "An online map", does: "Knows where everything is.", misses: "Does not know what you are building." },
  { name: "The game", does: "Knows when you are wrong.", misses: "Tells you afterward." },
];

const STOPS = [
  { name: "Target", figure: "1,440", unit: "concrete per minute", text: "The Pioneer names the output and the rate. This is the last decision required." },
  {
    name: "Machine counts",
    figure: "2,160",
    unit: "limestone per minute",
    text: "The tool works backward to the inputs, including 1,800 water per minute. The previous plan did not mention the water. The previous plan was hopeful.",
  },
  { name: "Layout", figure: "8 m", unit: "foundation grid", text: "Something you can build from, drawn on the same squares the game uses." },
  { name: "Transport", figure: "2", unit: "ways to move it", text: "Belts, trains, and where they go." },
];

const PARTS = [
  ["Data set", "Items, recipes, machines and nodes in one place"],
  ["Production planner", "From a target rate to machine counts and raw inputs"],
  ["Layout", "Machines placed on the foundation grid"],
  ["Transport", "Which belts and trains connect which factories"],
  ["Workspace", "One screen where the other four share their results"],
];

const REVIEW = [
  ["01 Starter", "Keep", "119 machines, 650 MW. Still operational."],
  ["02 Intermediate Iron", "Retire", "It has served its purpose."],
  ["03 Concrete", "Keep", "18 machines. No complaints were filed."],
  ["04 Steel", "Keep", "There is no room to grow."],
  ["05 Oil", "Keep, with changes", "Adequate."],
  ["06 Quartz", "Keep, with changes", "Pioneer’s remark: “everything was too compact.”"],
  ["07 Copper and Caterium", "Redesign", "FICSIT concurs."],
  ["08 Power", "Split decision", "Coal stays as is. Turbofuel is redesigned or retired."],
  ["09 Biologics", "Keep, with changes", "Adequate."],
  ["10 Boom", "Redesign", "Pioneer’s remark: “we rarely actually build this. it is an afterthought.”"],
  ["11 Hub", "Not started", "Noted."],
  ["12 Christmas town", "Not started", "FICSIT does not recognize this product line."],
  ["13 Aluminum, SAM and Nuclear", "Not started", "Noted, with interest."],
];

export default function SatisfactoryCase() {
  return (
    <>
      <article>
        <Opening tone="ink" meta="Personal / Tool / In planning" title={["One target in.", "One factory out."]} back={{ label: "Personal work", href: "/personal" }} className={styles.header}>
          <Row className={styles.opening}>
            <Col at={1} span={5}>
              <p className="text-body">
                Planning a factory in Satisfactory currently requires three tools that do not speak to each other. FICSIT considers this character
                building. Pioneer Bri considers it a defect, and is designing one tool to aid my gameplay.
              </p>
            </Col>
            <Col at={7} span={6}>
              <dl className={styles.counts}>
                {COUNTS.map((count) => (
                  <div key={count.name}>
                    <dt className={cx("text-data", kit.quiet)}>{count.name}</dt>
                    <dd className="text-display">{count.value}</dd>
                  </div>
                ))}
              </dl>
            </Col>
          </Row>
        </Opening>

        <Band>
          <h2 className={cx(kit.statement, styles.head)}>Three tools, no conversation</h2>
          <ul className={styles.tools}>
            {TOOLS.map((tool) => (
              <li key={tool.name}>
                <h3 className="text-subhead">{tool.name}</h3>
                <p className="text-body">{tool.does}</p>
                <p className="text-body">{tool.misses}</p>
              </li>
            ))}
          </ul>
          <p className={cx("text-body", styles.under)}>
            The Pioneer currently carries the numbers from one to the next by hand. FICSIT classifies this as manual logistics.
          </p>
        </Band>

        <section className={styles.lineBand}>
          <Painting src="satisfactory" />
          <div className={styles.lineInner}>
            <h2 className={cx("text-display", kit.title)}>The line</h2>
            <ol className={styles.line}>
              {STOPS.map((stop) => (
                <li key={stop.name}>
                  <h3 className="text-label">{stop.name}</h3>
                  <p className={styles.amount}>
                    <span className={cx("text-display", styles.figure)}>{stop.figure}</span> <span className="text-data">{stop.unit}</span>
                  </p>
                  <p className="text-body">{stop.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <Band title="Five parts">
          <Row>
            <Col at={1} span={7}>
              <Table label="The five parts of the tool" head={["Part", "What it holds"]} columns="2fr 4fr" rows={PARTS} />
            </Col>
            <Col at={9} span={4}>
              <Copy>
                <p>The first version covers everything through Tier 6. Ambition beyond that point has been scheduled.</p>
                <p>
                  Twelve production chains were worked out in advance and matched against the calculator. If the planner disagrees with them, the
                  planner is wrong. FICSIT finds this approach refreshing.
                </p>
              </Copy>
            </Col>
          </Row>
        </Band>

        <Band title="The review" tone="ink">
          <Row>
            <Col at={1} span={8}>
              <Statement>The Pioneer’s train network has been rebuilt twice. FICSIT has reclassified this as research.</Statement>
            </Col>
            <Col at={9} span={4}>
              <p className="text-body">
                Before planning anything new, the Pioneer audited thirteen existing and proposed factories. The verdicts are the Pioneer’s own. The
                tone is not.
              </p>
            </Col>
          </Row>
          <div className={styles.review}>
            <Table label="Factory review" head={["Factory", "Verdict", "Remarks"]} columns="4fr 3fr 5fr" rows={REVIEW} />
          </div>
          <Row className={styles.verdict}>
            <Col at={1} span={6}>
              <p className="text-body">
                The Pioneer keeps a catalog of architectural references, so the factories are nice to look at. FICSIT notes that decorating a logistics
                facility no one will visit is not strictly required. Pioneer Bri did it anyway. Root cause: enjoyment.
              </p>
            </Col>
            <Col at={8} span={5}>
              <p className={cx(kit.statement, styles.rated)}>Rated acceptable.</p>
            </Col>
          </Row>
        </Band>
      </article>
      <NextCase title="Mirror Study" href="/personal/mirror-study" count="Personal 5 of 7" />
    </>
  );
}
