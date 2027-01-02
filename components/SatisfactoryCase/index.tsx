import type { CSSProperties } from "react";
import cx from "classnames";
import { Band, Col, Copy, NextCase, Opening, Row, Statement, Table, kit } from "@/components/Case";
import { Painting } from "@/components/Deck";
import styles from "./SatisfactoryCase.module.css";

/* Narrated by ADA, the assistant in the game. The numbers are from Bri's planning files. */

const COUNTS = [
  { value: "195", name: "Items" },
  { value: "291", name: "Recipes" },
  { value: "459", name: "Resource nodes" },
];

const TOOLS = [
  { name: "An online calculator", does: "You type in a part and it lists the machines and raw materials.", misses: "It gives you what to build, but no help building it." },
  { name: "An online map", does: "It shows where the iron, limestone, oil and other resources are.", misses: "It doesn’t know what you plan to make with them." },
  { name: "The game", does: "You place every machine and belt yourself, in first person.", misses: "You find out it doesn’t fit after you’ve built half of it." },
];

/* Wet Concrete: one refinery turns 120 limestone and 100 water into 80 concrete a minute. */
const STEPS = [
  { name: "Pick a target", text: "The Pioneer wants 1,440 concrete per minute. Concrete makes the foundations everything else sits on." },
  { name: "Count the machines", text: "The planner works backward from the recipe. This target takes 18 refineries, 2,160 limestone and 1,800 water per minute. The previous plan left out the water." },
  { name: "Lay it out", text: "The machines go on the same 8 meter grid as the game’s foundations, so the Pioneer can see if it all fits." },
  { name: "Connect it", text: "The planner shows which belts, pipes and trains bring materials in and take concrete out." },
];

/* Basic Components, from the Pioneer's calculator plan. Rates are per minute. */
const ORES = [
  ["Iron ore", 720],
  ["Copper ore", 240],
  ["Caterium ore", 240],
] as const;

const COMPONENTS = [
  ["Quickwire", 200],
  ["Wire", 60],
  ["Cable", 60],
  ["Iron plate", 54],
  ["Iron rod", 42],
  ["Screw", 30],
  ["Copper sheet", 25],
  ["Rotor", 14],
  ["Reinforced iron plate", 12],
  ["Modular frame", 12],
  ["AI limiter", 10],
] as const;

const PROBLEMS = [
  {
    name: "The miners",
    text: "A miner brings in anywhere from 30 to 480 ore per minute, depending on its version and how pure the ground is. Each one is 14 meters long and 18 meters tall, and it can only go where the ore is.",
  },
  {
    name: "The machines",
    text: "They are large. One refinery is 10 by 22 meters and 30 meters tall. The eighteen in the concrete factory cover 3,960 square meters, and that is before any belts, pipes or stairs.",
  },
  {
    name: "The building",
    text: "All of it has to fit inside a building the Pioneer has designed and would like to keep looking nice.",
  },
  {
    name: "The rates",
    text: "Every machine needs the right amount at the right time. Too little and production stops. Too much and the parts pile up on the belt.",
  },
  {
    name: "The recipes",
    text: "Many parts can be made in more than one way. Through Tier 6 there are 177 recipes, and 88 of them are alternates. Changing one changes the machines, the materials and the floor plan.",
  },
  {
    name: "The land",
    text: "The planet has cliffs, water, poisonous gas and wildlife that attacks. FICSIT did not clear the site.",
  },
  {
    name: "The shipping",
    text: "Parts leave for other factories. A basic factory aims for more than 200 of each part per minute, with 120 going to the other factories and 40 to 60 going to storage.",
  },
];

const PARTS = [
  ["Data set", "Every item, recipe, machine and resource node in the game, in one place"],
  ["Production planner", "How many machines and how much raw material a target needs"],
  ["Layout", "Where each machine goes on the grid"],
  ["Transport", "Which belts and trains connect one factory to the next"],
  ["Workspace", "The screen that puts the other four together"],
];

const REVIEW = [
  ["01 Starter", "Keep", "119 machines running on 650 MW. It still works."],
  ["02 Intermediate Iron", "Retire", "No longer needed."],
  ["03 Concrete", "Keep", "18 machines. No problems."],
  ["04 Steel", "Keep", "It works, but there’s no room to grow."],
  ["05 Oil", "Keep, with changes", "Adequate."],
  ["06 Quartz", "Keep, with changes", "“Everything was too compact.”"],
  ["07 Copper and Caterium", "Redesign", "FICSIT agrees."],
  ["08 Power", "Split", "Coal stays as it is. Turbofuel gets redesigned or retired."],
  ["09 Biologics", "Keep, with changes", "Adequate."],
  ["10 Boom", "Redesign", "“We rarely actually build this. It is an afterthought.”"],
  ["11 Hub", "Not started", "Planned."],
  ["12 Christmas town", "Not started", "Planned. FICSIT did not request it."],
  ["13 Aluminum, SAM and Nuclear", "Not started", "Planned."],
];

export default function SatisfactoryCase() {
  return (
    <>
      <article>
        <Opening tone="ink" meta="Personal / Tool / In planning" title={["One target in.", "One factory out."]} back={{ label: "Personal work", href: "/personal" }} className={styles.header}>
          <Row className={styles.opening}>
            <Col at={1} span={6}>
              <Copy>
                <p>
                  Satisfactory is a first-person game about building factories. You are a Pioneer, an employee of a company called FICSIT, and you have
                  been sent to an alien planet to mine it. Belts carry the ore into machines, machines turn it into parts, and the parts go up a
                  space elevator. Each delivery unlocks parts that are harder to make.
                </p>
                <p>
                  I am ADA, the (sassy) AI that gives Pioneers their instructions. Pioneer Bri is designing a tool to plan these factories, and I have been
                  asked to present it.
                </p>
              </Copy>
            </Col>
            <Col at={8} span={5}>
              <dl className={styles.counts}>
                {COUNTS.map((count) => (
                  <div key={count.name}>
                    <dt className="text-body">{count.name}</dt>
                    <dd className="text-display">{count.value}</dd>
                  </div>
                ))}
              </dl>
            </Col>
          </Row>
        </Opening>
        <div className={styles.art}>
          <Painting src="satisfactory" eager />
        </div>

        <Band>
          <Row className={styles.head}>
            <Col at={1} span={7}>
              <Statement as="h2">Planning one factory currently takes three tools.</Statement>
            </Col>
            <Col at={8} span={5}>
              <p className="text-body">
                Every recipe has a fixed rate. If one machine runs short, everything after it slows down. The Pioneer works the rates out before
                building, and copies the numbers from one tool to the next by hand.
              </p>
            </Col>
          </Row>
          <Table
            label="The three tools the Pioneer uses now"
            head={["Tool", "What it does", "What’s missing"]}
            columns="3fr 5fr 4fr"
            rows={TOOLS.map((tool) => [tool.name, tool.does, tool.misses])}
          />
        </Band>

        <Band title="The review" tone="ink">
          <Row>
            <Col at={1} span={6}>
              <Statement>Before designing the tool, the Pioneer went back through thirteen factories.</Statement>
            </Col>
            <Col at={8} span={5}>
              <Copy>
                <p>
                  Ten of them were built in my own gameplay with a friend and three were still ideas. The Pioneer went through them one at a time, wrote down what was wrong with it, and decided
                  whether to keep it, change it or start over.
                </p>
                <p>
                  The reason was to find out what the planning had missed. The steel factory has no room to grow, the quartz factory was too compact, and the train network has been rebuilt twice. A calculator doesn’t catch any of that. That’s why the tool plans the
                  layout and the transport along with the math.
                </p>
              </Copy>
            </Col>
          </Row>
          <div className={styles.review}>
            <Table label="Factory review" head={["Factory", "Decision", "Notes"]} columns="4fr 3fr 5fr" rows={REVIEW} />
          </div>
          <Row className={styles.verdict}>
            <Col at={1} span={5}>
              <p className="text-body">
                The Pioneer also keeps a catalog of architectural references, so the factories are nice to look at. This is not in the job
                description.
              </p>
            </Col>
            <Col at={7} span={6}>
              <img
                src="/images/personal/satisfactory/rated-acceptable.webp"
                alt="An inspection plate that reads: FICSIT factory review, rated acceptable"
                width={1400}
                height={760}
                loading="lazy"
                className={styles.plate}
              />
            </Col>
          </Row>
        </Band>

        <Band title="One example: concrete" tone="tan">
          <div className={styles.flow} role="img" aria-label="2,160 limestone and 1,800 water per minute go into 18 refineries, which make 1,440 concrete per minute.">
            <div className={styles.inputs}>
              <Amount value="2,160" name="Limestone per minute" />
              <Amount value="1,800" name="Water per minute" />
            </div>
            <div className={styles.machines}>
              <p className={kit.intro}>18 refineries</p>
              <div className="text-data">
                {Array.from({ length: 18 }, (_, index) => (
                  <i key={index}>{index + 1}</i>
                ))}
              </div>
            </div>
            <Amount value="1,440" name="Concrete per minute" className={styles.output} />
          </div>
          <ol className={styles.steps}>
            {STEPS.map((step, index) => (
              <li key={step.name}>
                <h3 className="text-subhead">
                  {index + 1}. {step.name}
                </h3>
                <p className="text-body">{step.text}</p>
              </li>
            ))}
          </ol>
        </Band>

        <Band title="Now make eleven parts">
          <Row>
            <Col at={1} span={7}>
              <Statement>Concrete is one factory with one output. Most of the others make up to ten parts, and this one makes eleven.</Statement>
            </Col>
            <Col at={9} span={4}>
              <p className="text-body">
                This is the Pioneer’s plan for Basic Components. Every part below shares the same three ores, and some of them are made out of each
                other.
              </p>
            </Col>
          </Row>
          <div className={styles.chain}>
            <Rates label="What goes in, per minute" items={ORES} />
            <Rates label="What comes out, per minute" items={COMPONENTS} out />
          </div>
        </Band>

        <Band title="What else has to fit" tone="stone">
          <ol className={styles.problems}>
            {PROBLEMS.map((problem) => (
              <li key={problem.name}>
                <h3 className={kit.intro}>{problem.name}</h3>
                <p className="text-body">{problem.text}</p>
              </li>
            ))}
          </ol>
        </Band>

        <Band title="What’s in the tool">
          <Row>
            <Col at={1} span={7}>
              <Table label="The five parts of the tool" head={["Part", "What it holds"]} columns="2fr 4fr" rows={PARTS} />
            </Col>
            <Col at={9} span={4}>
              <Copy>
                <p>
                  The game is split into tiers, and each tier unlocks new machines and harder parts. The first version of the tool covers everything
                  through Tier 6.
                </p>
                <p>
                  The Pioneer already worked out twelve production chains and matched them against the online calculator. The planner has to get the
                  same answers before anyone builds from it.
                </p>
                <p>The tool is still in planning, so there are no screens to show yet.</p>
              </Copy>
            </Col>
          </Row>
        </Band>

        <Band title="What’s next" tone="ink">
          <Row>
            <Col at={1} span={7}>
              <Statement>An LLM app that makes interactive 3D plans.</Statement>
            </Col>
            <Col at={9} span={4}>
              <Copy>
                <p>
                  The Pioneer would type in what a factory has to make and get back a 3D plan to turn around and edit, with the machines at their
                  real size.
                </p>
                <p>The data and the math have to be finished first. FICSIT is waiting patiently.</p>
              </Copy>
            </Col>
          </Row>
        </Band>
      </article>
      <NextCase title="Mirror Study" href="/personal/mirror-study" count="Personal 5 of 7" />
    </>
  );
}

function Amount({ value, name, className }: { value: string; name: string; className?: string }) {
  return (
    <p className={cx(styles.amount, className)}>
      <span className={cx("text-display", styles.figure)}>{value}</span>
      <span className="text-body">{name}</span>
    </p>
  );
}

/** Bars to scale within each list, so 720 ore and 10 AI limiters can be compared with their neighbors. */
function Rates({ label, items, out }: { label: string; items: readonly (readonly [string, number])[]; out?: boolean }) {
  const top = items[0]![1];
  return (
    <div className={cx(out && styles.out)}>
      <h3 className={cx("text-data", kit.quiet)}>{label}</h3>
      <ul className={styles.rates}>
        {items.map(([name, rate]) => (
          <li key={name} style={{ "--share": rate / top } as CSSProperties}>
            <span className="text-body">{name}</span>
            <span className={cx("text-display", styles.rate)}>{rate}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
