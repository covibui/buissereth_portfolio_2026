import type { CSSProperties } from "react";
import cx from "classnames";
import { Band, Col, Copy, Facts, Intro, NextCase, Opening, Row, Statement, Trio, kit } from "@/components/Case";
import { Painting } from "@/components/Deck";
import Figure from "@/components/Figure";
import styles from "./VitalityCase.module.css";

/* Case 02. The copy follows Bri's own edits on the Figma page "Case studies".
   The prototype holds made-up clients only. */

const IMG = "/images/work/vitality";
const quiet = cx("text-data", kit.quiet);

const TRACKS = [
  {
    key: "Track one",
    name: "The business",
    text: "The offer, the brand, the website and the launch plan. It answers whether the practice can open.",
    done: 29,
    ready: 12,
    waiting: 16,
  },
  {
    key: "Track two",
    name: "The care system",
    text: "Intake, records, plans and what the client sees. It answers whether one person can run the practice day to day.",
    done: 2,
    ready: 6,
    waiting: 3,
  },
];

/* Start and length are shares of the row, as drawn: the later phases are longer. */
const PHASES = [
  { name: "Foundation", when: "Months 1 to 2", start: 0, length: 8.6, what: "Registration, payments, records, the testing vendor, the brand and a first website.", next: "All of it is live, and a few people are waiting to start." },
  { name: "Soft launch", when: "Months 3 to 4", start: 8.6, length: 8.6, now: true, what: "A small founding group, on the core service only.", next: "The first clients have given feedback at 30 and 60 days." },
  { name: "Stabilize and grow", when: "Months 5 to 9", start: 17.2, length: 20.8, what: "The higher tier, more services, referral partners and regular articles.", next: "Clients stay past 90 days, and some of the new ones come from referrals." },
  { name: "Scale", when: "Months 10 to 18", start: 38, length: 37, what: "Reach capacity, open a waitlist and try a first digital product.", next: "Clients renew, and the numbers show which services to keep." },
  { name: "Expand", when: "Year 2 and on", start: 75, length: 25, what: "A decision about a second practitioner or a second market.", next: "The calendar stays nearly full for three months and the waitlist keeps growing." },
];

const HELD = ["Business email", "Social handles", "Website", "Final brand kit"];

const MOVING = [
  { name: "Brand kit", value: "In review" },
  { name: "Intake and onboarding", value: "Next" },
  { name: "Website pages", value: "Designing ahead" },
  { name: "Claims checklist", value: "Ready to start" },
];

const COLORS = [
  { name: "Linen, 60%", use: "Backgrounds", hex: "#f5f1ed", share: 60 },
  { name: "Taupe, 15%", use: "Cards and dividers", hex: "#a99985", share: 15 },
  { name: "Charcoal, 15%", use: "Text and the logo", hex: "#252323", share: 15 },
  { name: "Olive, 6%", use: "The one action", hex: "#898952", share: 6 },
  { name: "Slate, 4%", use: "Links and data", hex: "#70798c", share: 4 },
];

const PATH = [
  { name: "Intake", text: "The first questions, and what happens after they’re sent." },
  { name: "DNA results", text: "What the test found, in plain words." },
  { name: "Personal plan", text: "What to do each day, and why." },
  { name: "Monthly coaching", text: "What changed, and what comes next." },
];

const STATUS = [
  { name: "Done", text: "The business foundations, the roadmap, the first brand direction and a 12-screen prototype." },
  { name: "In review", text: "The brand identity and the homepage design." },
  { name: "Open", text: "The domain, the prices for the higher tiers and the intake system." },
  {
    name: "Results",
    text: "The practice is in soft launch, so there are no numbers yet. I’ll track how long intake takes, the admin hours per client and how many clients stay.",
  },
  { name: "What I learned", text: "I’ll write this when the project wraps." },
];

function Mark() {
  return (
    <svg viewBox="0 0 191 208" role="img" aria-label="The Vitality mark, a V that grows a leaf">
      <path d="M17.6 21.2C13.9 9.7 6.4 4.5.6 2.6-.2 2.3-.2.7.6.6c30.2-4.5 47.5 21.2 52.5 35.3l46.6 137.7c.2.5.9.7 1.2.2 14.1-20.1 31.3-47.5 31.3-64.3 0-25.2-31-34.4-31-37.1 0-2.7 5.2-2.2 18-6 20.3-6 16.5-24 30.7-47.4C160-.1 179.200-.6 190.400.1c.8 0 1 1.500.300 1.900-6 3.500-15 13.700-20 36.100-5.700 25.300-30.500 30.400-44.300 33.500-.7.2-.7 1.300.1 1.500 25.500 5.900 24 31.700 13 50-11.500 19.100-24.400 41.300-29 49.600-9.600 19.200 2.800 29 9.500 33.800.5.4.3 1.200-.4 1.200-31.500 2.800-46.100-21.100-49-31.200L17.600 21.200Z" />
    </svg>
  );
}

export default function VitalityCase() {
  return (
    <>
      <article>
        <Opening meta="02 / Brand, product and operations direction" title={["Vitality"]} back={{ label: "The archive", href: "/#work" }} className={styles.opening}>
          <div className={styles.flower} aria-hidden="true">
            <Painting src="flower" eager />
          </div>
          <div className={styles.lede}>
            <Statement>A second practice, planned as it opens.</Statement>
            <Copy>
              <p>
                The founder behind VMC is opening a second wellness practice. It’s in soft launch now. This time the brand, the product and the way it
                runs are planned together.
              </p>
            </Copy>
          </div>
        </Opening>

        <Band>
          <Row>
            <Col at={5} span={8}>
              <h2 className={cx("text-display", kit.title, styles.tight)}>Nothing is broken...yet.</h2>
            </Col>
            <Col at={8} span={4}>
              <Copy>
                <p>
                  VMC had an old mess to untangle. Vitality has none, which sounds easier. It also means there is no grace period. Whatever gets
                  decided now is what the team inherits on day one.
                </p>
              </Copy>
            </Col>
          </Row>
          <Facts
            items={[
              { name: "Role", value: "Project Lead" },
              { name: "Client", value: "A second wellness venture" },
              { name: "Scope", value: "Business plan, brand and care system" },
              { name: "Status", value: "In soft launch" },
            ]}
          />
        </Band>

        <Band flush="top">
          <Row>
            <Col at={5} span={8}>
              <p className={quiet}>What it is</p>
              <Statement>
                Vitality is an online wellness practice. It uses a client’s DNA test to build a personal plan, then coaches them through it month by
                month.
              </Statement>
            </Col>
          </Row>
          <h2 className={cx("text-display", kit.title, styles.spaced)}>Two tracks</h2>
          <div className={styles.tracks}>
            {TRACKS.map((track) => (
              <section key={track.key}>
                <p className={quiet}>{track.key}</p>
                <Statement as="h3">{track.name}</Statement>
                <p className="text-body">{track.text}</p>
                <div
                  className={styles.board}
                  role="img"
                  aria-label={`${track.done + track.ready + track.waiting} tasks: ${track.done} done, ${track.ready} I can start now, ${track.waiting} waiting on the owner`}
                >
                  {Array.from({ length: track.done + track.ready + track.waiting }, (_, index) => (
                    <i key={index} className={cx(index < track.done ? styles.done : index < track.done + track.ready && styles.ready)} />
                  ))}
                </div>
                <p className="text-data">{track.done + track.ready + track.waiting} tasks</p>
              </section>
            ))}
          </div>
          <ul className={cx("text-data", styles.legend)}>
            <li>
              <i className={styles.done} /> Done
            </li>
            <li>
              <i className={styles.ready} /> I can start now
            </li>
            <li>
              <i /> Waiting on the owner
            </li>
            <li className={kit.quiet}>My task board on December 11, 2026</li>
          </ul>
          <Trio
            did="Split the work into two tracks and gave each one its own task list."
            why="The practice can and has opened without custom software. If everything depended on one task list, there would be too many bottlenecks. Realistically, the business would suffer."
            gave="Some consistency. The brand and the prototype were designed apart, and I still have to bring them together to be the North Star Vision."
          />
        </Band>

        <Band title="The Roadmap" tone="ink">
          <Row>
            <Col at={5} span={8}>
              <Statement>Five phases, from setup to expansion. Each one has a length and a condition for moving on.</Statement>
            </Col>
          </Row>
          <ol className={styles.roadmap}>
            {PHASES.map((phase, index) => (
              <li key={phase.name}>
                <div className={styles.lane}>
                  <span
                    className={cx(styles.bar, phase.now && styles.barNow)}
                    style={{ "--start": `${phase.start}%`, "--length": `${phase.length}%` } as CSSProperties}
                    aria-hidden="true"
                  />
                  {phase.now && (
                    <span className={cx("text-data", styles.here)} style={{ "--start": `${phase.start + phase.length}%` } as CSSProperties}>
                      We are here.
                    </span>
                  )}
                </div>
                <div className={styles.phase}>
                  <h3 className={kit.statement}>
                    <span className={kit.quiet}>{index}</span> {phase.name}
                  </h3>
                  <p className={cx(quiet, styles.when)}>{phase.when}</p>
                  <div>
                    <p className={quiet}>What happens</p>
                    <p className="text-body">{phase.what}</p>
                  </div>
                  <div>
                    <p className={quiet}>We move on when</p>
                    <p className="text-body">{phase.next}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
          <Row className={styles.spaced}>
            <Col at={3} span={9}>
              <Statement>
                Phase 0 was planned as two months and it has taken longer. Conditions for Phase 0 haven’t been satisfied to my liking, so the plan is
                adapting.
              </Statement>
            </Col>
          </Row>
          <Trio
            did="Laid out the launch in five phases. Each one has a length and a condition to meet before the next one starts."
            why="The practice is already operating while parts of the setup are unfinished. The conditions separate what a small founding group can live with from what has to be done before it grows."
            gave="Fixed dates. A phase ends when its condition is met, so I can’t promise a month for the next one."
          />
        </Band>

        <Band title="Phase zero">
          <Statement>One missing piece holds up four others.</Statement>
          <div className={styles.domain}>
            <p className={styles.disc}>
              <span className={kit.statement}>Domain</span>
              <span className="text-data">Still to secure</span>
            </p>
            <svg viewBox="0 0 240 400" preserveAspectRatio="none" aria-hidden="true">
              {[50, 150, 250, 350].map((y) => (
                <path key={y} d={`M0 200C120 200 120 ${y} 240 ${y}`} />
              ))}
            </svg>
            <ul className={kit.statement}>
              {HELD.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <p className={cx(quiet, styles.spaced)}>Moving without the domain</p>
          <div className={styles.moving}>
            <Facts items={MOVING} />
          </div>
          <Trio
            did="Mapped which tasks wait on which. Then I sorted the rest by whether I could start without an answer."
            why="A long list makes everything look equally late. The map showed that the domain holds up four other things, so it’s the first thing I ask about."
            gave="Some certainty. I’m preparing intake and page designs early, and parts of them may change."
          />
        </Band>

        <section className={styles.draft}>
          <img src="/images/reveal/the-new-york-public-library-dBi_39NaHCE-unsplash.jpg" alt="" loading="lazy" />
          <div>
            <Statement as="h2">Nothing here is final.</Statement>
            <p className="text-body">The identity is a draft the owner is still reviewing. This is where it stands today.</p>
          </div>
        </section>

        <Band title="The mark" tone="linen">
          <div className={styles.marks}>
            <figure>
              <div className={styles.primary}>
                <Mark />
              </div>
              <figcaption className="text-data">Primary</figcaption>
            </figure>
            <figure>
              <div className={styles.reversed}>
                <Mark />
              </div>
              <figcaption className="text-data">Reversed</figcaption>
            </figure>
          </div>
          <ul className={styles.colors}>
            {COLORS.map((color) => (
              <li key={color.name} style={{ "--share": color.share, "--color": color.hex } as CSSProperties}>
                <i aria-hidden="true" />
                <span className="text-subhead">{color.name}</span>
                <span className={quiet}>{color.use}</span>
              </li>
            ))}
          </ul>
          <Row className={styles.spaced}>
            <Col at={1} span={8}>
              <Figure src={`${IMG}/site-hero.webp`} alt="Homepage concept: the words Health, personalized. Life, optimized. in large serif capitals" caption="Homepage, low fidelity concept" />
            </Col>
            <Col at={9} span={4}>
              <Figure src={`${IMG}/flower-card.webp`} alt="A white lily behind a blank card embossed with the word Vitality" caption="Card concept, made with AI. Not printed." />
            </Col>
          </Row>
          <Trio
            did="This is the first official visual identity I’ve made. I had to research, study and iterate, and I’ve been stuck on this part for way too long."
            why="The palette changed three times while the strategy was still moving, and the documents stopped matching. Fewer colors with fixed jobs are easier to keep the same everywhere."
            gave="Time. I wasn’t confident in my work at this step, so this was months of trying."
          />
        </Band>

        <Band title="Not a clinic">
          <Trio
            did="Followed the guidelines the business gave me about wellness and applied them to the brand."
            why="Vitality offers wellness education. One wrong word can promise medical care the practice doesn’t give, so the rule has to be easy to follow while writing a caption or an email."
            gave="Stronger claims. “Support” is a softer word than “cure”, and it has to be."
          />
        </Band>

        <Band title="One file" tone="olive">
          <Row>
            <Col at={5} span={8}>
              <Statement>A concept for the custom system the practice could grow into. Everything about a client sits in one file.</Statement>
            </Col>
          </Row>
          <Row>
            <Col at={1} span={3} className={styles.beside}>
              <h3 className="text-subhead">The day first</h3>
              <p className="text-body">It opens on today’s sessions and what needs a reply.</p>
              <p className={cx(quiet, styles.sample)}>Every screen shows made-up sample clients.</p>
            </Col>
            <Col at={4} span={9}>
              <img src={`${IMG}/portal-today.webp`} alt="Prototype: the practitioner’s day, with two check-ins on the left and messages that need a reply on the right" width={1746} height={1092} loading="lazy" />
            </Col>
          </Row>
          <Row>
            <Col at={1} span={9} className={styles.first}>
              <img src={`${IMG}/portal-note.webp`} alt="Prototype: a new session note on the left, with the last session open beside it for reference" width={1680} height={1050} loading="lazy" />
            </Col>
            <Col at={10} span={3}>
              <h3 className="text-subhead">Write with the history open</h3>
              <Copy>
                <p>The note sits beside the last session, the plan and the DNA results, so nobody has to search before writing.</p>
                <p>A note can be saved as a draft or signed.</p>
              </Copy>
            </Col>
          </Row>
          <Row className={styles.spaced}>
            <Col at={1} span={10}>
              <p className={quiet}>The same result, written twice</p>
              <Statement>
                The practitioner sees the gene and how it shapes the plan. The client sees what it means and what to do about it.
              </Statement>
            </Col>
            <Col at={1} span={6}>
              <figure>
                <img src={`${IMG}/dna-practitioner.webp`} alt="Practitioner view of a caffeine result: the gene, the genotype, what it means and how it shapes the care plan" width={1320} height={749} loading="lazy" />
                <figcaption className={cx(quiet, styles.caption)}>Practitioner</figcaption>
              </figure>
            </Col>
            <Col at={7} span={6} className={styles.lower}>
              <figure>
                <img src={`${IMG}/dna-client.webp`} alt="Client view of the same result: what it means and a box titled What we're doing about it" width={1320} height={819} loading="lazy" />
                <figcaption className={cx(quiet, styles.caption)}>Client</figcaption>
              </figure>
            </Col>
          </Row>
          <Trio
            did="Built a working prototype with 12 screens and took it through three versions, using sample clients. The practitioner hasn’t tested it yet."
            why="The practitioner already has a doctor’s workflow: see the client, talk, gather history and concerns, write the note, issue the DNA test, follow up with the plan. The prototype keeps that order, so the system feels familiar from the first day."
            gave="A custom system at launch, because I cannot confidently keep health data safe in a homemade one yet. It’s the North Star, and this concept shows what we’re working toward."
          />
        </Band>

        <Band title="Who decides">
          <Row>
            <Col at={1} span={5}>
              <h3 className={quiet}>The owner</h3>
              <ul className={cx(kit.statement, styles.plain)}>
                <li>Name and domain</li>
                <li>Prices and tiers</li>
                <li>Vendors</li>
                <li>Where it can operate</li>
              </ul>
            </Col>
            <Col at={7} span={6} className={styles.lower}>
              <h3 className={quiet}>Me</h3>
              <ul className={cx(kit.statement, styles.plain)}>
                <li>The order of the work</li>
                <li>Research and options</li>
                <li>Design and writing</li>
                <li>Recommendations</li>
              </ul>
            </Col>
          </Row>
          <Trio
            did="Wrote a weekly brief that lists the open questions by urgency."
            why="The owner is also the practitioner, so time to decide is short. Choosing between three options is easier than answering a blank question."
            gave="Some range. If I leave an option out, it may not come up."
          />
        </Band>

        <Band title="What’s next" tone="sand">
          <Row>
            <Col at={1} span={3}>
              <p className={quiet}>The most critical part</p>
            </Col>
            <Col at={5} span={8}>
              <Statement>Design and prototype the client experience.</Statement>
              <p className={cx("text-body", styles.under)}>
                Clients are already coming in. What they see, from the first form to the monthly check-in, is the part I need to get right next.
              </p>
            </Col>
          </Row>
          <ol className={styles.path}>
            {PATH.map((step) => (
              <li key={step.name}>
                <h3 className="text-subhead">{step.name}</h3>
                <p className="text-body">{step.text}</p>
              </li>
            ))}
          </ol>
        </Band>

        <Band title="Where it stands">
          <dl className={styles.status}>
            {STATUS.map((item) => (
              <div key={item.name}>
                <dt className="text-subhead">{item.name}</dt>
                <dd>
                  <Intro>{item.text}</Intro>
                </dd>
              </div>
            ))}
          </dl>
          <p className={cx(quiet, styles.under)}>Based on the project files from December 2026 and the status in January 2027</p>
        </Band>
      </article>
      <NextCase title="Safe Passage" href="/work/dine-safe-passage" count="02 of 9" />
    </>
  );
}
