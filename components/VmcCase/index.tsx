import cx from "classnames";
import { Band, Col, Copy, Facts, Intro, NextCase, Notes, Opening, Pinned, Row, Statement, Table, Trio, kit } from "@/components/Case";
import Figure from "@/components/Figure";
import styles from "./VmcCase.module.css";

/* Case 01. The copy follows Bri's own edits on the Figma page "Case studies". */

const IMG = "/images/work/vmc-aesthetics";

const quiet = cx("text-data", kit.quiet);

const PALETTE = [
  { name: "Cream", share: "60% of a page" },
  { name: "Espresso", share: "15% of a page" },
  { name: "Slate", share: "15% of a page" },
  { name: "Sand", share: "10% of a page" },
];

const BOOKING = [
  { step: "Book the exact service.", reason: "Price, length and room all depend on it." },
  { step: "Check that the provider works that day.", reason: "A time that looks open may not have anyone behind it." },
  { step: "Say the date, time, service and price out loud.", reason: "It prevents surprises at checkout." },
  { step: "Wait until the room is confirmed ready.", reason: "Nobody gets walked into a room that isn’t set up." },
];

const PARTS = ["Purpose", "Owner", "Trigger", "Steps", "Handoffs", "Do and don’t", "If something goes wrong"];

const TASKS = [
  { group: "Front desk", count: 7 },
  { group: "Clinical", count: 6 },
  { group: "Billing", count: 5 },
  { group: "Scheduling", count: 4 },
  { group: "Admin", count: 4 },
  { group: "Digital", count: 4 },
];

export default function VmcCase() {
  return (
    <>
      <article>
        <Opening
          meta="01 / Branding, design systems, operations"
          title={["One brand for", <span key="two" className={styles.painted}>two specialties</span>]}
          back={{ label: "The archive", href: "/#work" }}
          className={kit.flushBottom}
        />
        <img src="/images/reveal/national-library-of-australia-CrZwPAJWx8o-unsplash.jpg" alt="" width={1920} height={1369} className={styles.painting} />

        <Band>
          <Row>
            <Col at={4} span={8}>
              <Statement>An internal medicine practice and an aesthetics clinic share one front desk.</Statement>
            </Col>
            <Col at={4} span={4}>
              <Copy>
                <p>
                  Vital Medical Care &amp; Aesthetics grew fast, and it looked like a different business everywhere it showed up. The logo was
                  treated one way on a flyer, another way on Instagram and another on the front desk signage.
                </p>
              </Copy>
            </Col>
            <Col at={8} span={4}>
              <Copy>
                <p>
                  The way the clinic ran was fragmented too. I worked the front desk for six months, so I saw both problems up close. I wrote
                  guidelines for how the clinic looks, and then for how it runs.
                </p>
              </Copy>
            </Col>
          </Row>
          <Facts
            items={[
              { name: "Role", value: "Product Designer & Consultant" },
              { name: "Client", value: "VMC Aesthetics and Wellness" },
              { name: "Scope", value: "Brand, templates, website, procedures" },
              { name: "When", value: "2023 to 2025" },
            ]}
          />
        </Band>

        <Band title="At a glance" flush="top">
          <div className={styles.bento} role="region" aria-label="The project in one picture, scroll sideways on a phone" tabIndex={0}>
            <img
              src={`${IMG}/bento.webp`}
              alt="Tiles from the project: the new homepage, the logo, the header going from eight links to four, six audit findings, the old and new services pages, type and color, the mobile homepage, the benefits ring, appointment cards and the seven-step process."
              width={1344}
              height={2145}
              loading="lazy"
            />
          </div>
        </Band>

        <Band title="Heuristic Evaluation" tone="sand">
          <Row>
            <Col at={1} span={7}>
              <Figure caption="The old services page">
                <Pinned
                  src={`${IMG}/services-old.webp`}
                  alt="The clinic’s old services page: a header with eight links, the same title in two banners, and a list of treatments where some photos are missing."
                  width={1233}
                  height={1318}
                  pins={[
                    { n: 1, x: 46, y: 4.5 },
                    { n: 2, x: 4, y: 35 },
                    { n: 3, x: 13.5, y: 71.5 },
                  ]}
                />
              </Figure>
            </Col>
            <Col at={8} span={5}>
              <p className={cx(quiet, styles.gap)}>The website</p>
              <Notes
                items={[
                  { title: "Eight links in the header", text: "Five of them open a second menu, so a visitor has to guess the category before seeing a treatment." },
                  { title: "The title shows up twice", text: "Two banners fill the screen before the first treatment appears." },
                  { title: "Treatments with no photo", text: "Three of the ten treatments show a placeholder icon." },
                  { title: "The wrong introduction", text: "The IV therapy page opens with a sentence about microneedling." },
                ]}
              />
              <Pinned
                className={styles.intro}
                src={`${IMG}/iv-intro-old.webp`}
                alt="The top of the old IV therapy page. The line under the title describes microneedling."
                width={1012}
                height={230}
                pins={[{ n: 4, x: 3, y: 62 }]}
              />
            </Col>
          </Row>
          <Row>
            <Col at={1} span={10}>
              <p className={cx(quiet, styles.gap)}>The front desk</p>
              <Statement>
                The steps for booking and billing were complicated and always changing. Recurring tasks belonged to everyone, so some of them fell
                through.
              </Statement>
            </Col>
            <Col at={7} span={6}>
              <h3 className={quiet}>Why I worked on both</h3>
              <Intro>
                A brand can’t hold if the operations change so frequently. Whether a patient reads the website, makes a call or walks in, all three
                should feel like the same clinic.
              </Intro>
            </Col>
          </Row>
        </Band>

        <Band title="One kit" tone="slate">
          <div className={styles.kit}>
            <div className={styles.seal}>
              <img src={`${IMG}/seal.webp`} alt="The VMC Aesthetics logo in a ring of brush lines" width={840} height={824} loading="lazy" />
            </div>
            <img src={`${IMG}/card-front.webp`} alt="Appointment card, front, with the logo" width={891} height={552} loading="lazy" />
            <img src={`${IMG}/card-back.webp`} alt="Appointment card, back, with lines for date, time and service" width={891} height={552} loading="lazy" />
            <ul className={styles.palette}>
              {PALETTE.map((color) => (
                <li key={color.name} className={styles[color.name.toLowerCase()]}>
                  <span className="text-data">{color.name}</span>
                  <span className="text-data">{color.share}</span>
                </li>
              ))}
            </ul>
          </div>
          <Trio
            did={
              <>
                <p>
                  Before, the artifacts looked different, made by different people at different times. I repeated the cycle one last time, but I made
                  sure handoff was optimized so they didn’t repeat the cycle.
                </p>
                <p>A fixed set of logo versions for both specialties. They are saved as variables and text styles in Figma.</p>
              </>
            }
            why="When everyone picks from the same short list, a flyer and a post look related no matter who made them."
            gave={
              <>
                <p>Some freedom. For example, the existing assets are not optimal for small sizes and digital settings.</p>
                <p>Also, the script font is limited to one accent per heading, because it gets hard to read in a longer line.</p>
              </>
            }
          />
        </Band>

        <Band title="Fewer Doors">
          <p className={quiet}>Before: eight links, five with menus</p>
          <div className={styles.scroller} role="region" aria-label="The old header, scroll sideways on a phone" tabIndex={0}>
            <img src={`${IMG}/header-old.webp`} alt="The old website header: Home, Injectables, Skin Treatments, Body Treatments, Wellness, Medical Services, About and Contact" width={2160} height={126} loading="lazy" />
          </div>
          <p className={cx(quiet, styles.after)}>After: four links</p>
          <img
            className={styles.full}
            src={`${IMG}/services-new.webp`}
            alt="The new services page. The header has four links: Services, Products, About and Contact."
            width={1368}
            height={1008}
            loading="lazy"
          />
          <Trio
            did="Every service sits on one page, grouped under a heading with a short introduction. It needed clarification to reduce the confusion from users."
            why="The old menus asked people to know the category first. Is microneedling a skin treatment or a body treatment? A new patient can’t be expected to know, so I put the list where they can explore."
            gave="Somebody who already knows what they want goes through the services page first. However, the new client experience greatly improved."
          />
          <Row className={styles.iv}>
            <Col at={1} span={4}>
              <Figure
                src={`${IMG}/iv-old.webp`}
                alt="The old IV therapy page: long paragraphs on a dark block that runs off the screen"
                caption="IV therapy page, before"
              />
            </Col>
            <Col at={5} span={8}>
              <Figure
                src={`${IMG}/iv-new.webp`}
                alt="The new IV therapy page: a portrait, the title and one line under it"
                caption="IV therapy page, after"
              />
            </Col>
          </Row>
          <Row>
            <Col at={3} span={8}>
              <img
                className={styles.full}
                src={`${IMG}/benefits-ring.webp`}
                alt="Seven benefits of IV therapy set around a broken ring with a portrait in the middle"
                width={1539}
                height={1245}
                loading="lazy"
              />
            </Col>
            <Col at={3} span={8}>
              <h3 className={quiet}>The ring</h3>
              <Intro>
                The old page explained IV therapy in paragraphs on a dark block that ran off the screen. I split the benefits into seven short points
                around a broken ring, like the one in the logo, so they can be scanned without reading the whole page.
              </Intro>
            </Col>
          </Row>
        </Band>

        <Band tone="tan">
          <Row>
            <Col at={1} span={6}>
              <h2 className={cx("text-display", kit.title)}>Safe Zones</h2>
              <Statement>The staff make their own posts.</Statement>
              <dl className={cx("text-body", styles.reasons)}>
                <div>
                  <dt className={quiet}>What I did</dt>
                  <dd>Each template marks where text and logos can go. On a story, the top 250 and bottom 350 pixels stay empty.</dd>
                </div>
                <div>
                  <dt className={quiet}>Why</dt>
                  <dd>
                    Instagram puts its own buttons over those areas. With the zones marked, a post still looks right after the app crops it, and
                    nobody has to wait for a designer.
                  </dd>
                </div>
                <div>
                  <dt className={quiet}>What it gave up</dt>
                  <dd>Close to a third of each story can’t hold text, so headlines have to be short.</dd>
                </div>
              </dl>
            </Col>
            <Col at={8} span={4}>
              <Figure
                src={`${IMG}/story-template.webp`}
                alt="Story template with the top 250 and bottom 350 pixels marked as safe zones, and the headline between them"
                caption="The profile name covers the top band. The reply bar covers the bottom one."
              />
            </Col>
          </Row>
        </Band>

        <Band title="Write it Down">
          <Trio
            did="Written procedures for booking and billing, and policies for cancellations, refunds and unpaid balances."
            why="If the answer depends on who picks up the phone, patients get a different clinic each time. The steps come with their reasons, because people follow a rule they understand."
            gave="Time. Written procedures go out of date but can be maintained. It is best for new staff or new care procedures that inevitably occur."
          />
          <div className={styles.booking}>
            <div className={cx(quiet, styles.bookingHead)}>
              <span>From the booking procedure</span>
              <span>The reason</span>
            </div>
            <ol>
              {BOOKING.map((item) => (
                <li key={item.step}>
                  <Statement as="h3">{item.step}</Statement>
                  <Intro className={kit.quiet}>{item.reason}</Intro>
                </li>
              ))}
            </ol>
          </div>
          <p className={cx(quiet, styles.after)}>Every procedure has the same seven parts</p>
          <ol className={cx("text-subhead", styles.parts)}>
            {PARTS.map((part) => (
              <li key={part}>{part}</li>
            ))}
          </ol>
        </Band>

        <Band title="One Owner Each" tone="ink">
          <Trio
            did="A list of thirty recurring tasks in six groups. Each task has one owner and one backup."
            why="A task that belongs to everyone gets skipped, because each person assumes somebody else did it. One name settles that."
            gave="A single owner can turn into a bottleneck. The backup is there for the days that person is out."
          />
          <ul className={styles.tasks}>
            {TASKS.map((task, row) => (
              <li key={task.group}>
                <span className="text-subhead">{task.group}</span>
                <span className={styles.squares} aria-hidden="true">
                  {Array.from({ length: task.count }, (_, index) => (
                    <i key={index} className={cx(row === 0 && styles.hot)} />
                  ))}
                </span>
                <span className="text-subhead">{task.count}</span>
              </li>
            ))}
          </ul>
          <p className={quiet}>One square is one recurring task. The front desk carries the most.</p>
          <div className={styles.after}>
            <Table
              label="Three smaller rules"
              head={["Three smaller rules", "What", "Why"]}
              columns="3fr 5fr 4fr"
              rows={[
                ["File names", "Every file has one place and a name built from its category, a description and a version or date.", "Anyone can find the current one without asking."],
                ["Problem log", "It records what failed and leaves out who did it.", "People report a problem sooner when it isn’t about blame."],
                [
                  "Team chat",
                  "No new app. I planned it as a five minute lesson in person with one rule: if it involves a client, an appointment or money, it goes in the chat.",
                  "A tool that takes no training is one people will keep using.",
                ],
              ]}
            />
          </div>
        </Band>

        <Band>
          <Row>
            <Col at={4} span={9}>
              <Statement>One coherent foundation so the team can hold the standard without me in the room.</Statement>
            </Col>
          </Row>
          <h2 className={cx("text-display", kit.title, styles.stands)}>Where it stands</h2>
          <dl className={styles.status}>
            <div>
              <dt className="text-subhead">In use</dt>
              <dd className={kit.intro}>The design system, the email marketing and posts and card templates</dd>
            </div>
            <div>
              <dt className="text-subhead">Waiting for the clinic</dt>
              <dd className={kit.intro}>Implementation of the website designs</dd>
            </div>
            <div>
              <dt className="text-subhead">What I learned</dt>
              <dd className={cx("text-body", kit.copy)}>
                <p>
                  This project became much bigger than I initially anticipated. What started as a relatively straightforward presentation quickly
                  revealed a need for more structure behind the business itself. Before I could confidently work on how the company presented its
                  ideas, I needed a clearer understanding of what those ideas were, how everything connected, and what foundation the business was
                  actually building on.
                </p>
                <p>
                  That process was stressful at times. Establishing a cohesive structure meant taking on work well beyond the original scope, but it
                  was difficult to move forward without having solid ground to work from. I couldn’t ignore the gaps and expect the final result to
                  feel considered or credible. As a result, the project evolved into something much more involved, and in many ways, it is still
                  evolving.
                </p>
                <p>
                  Looking back, I think my biggest challenge was balancing the need to build a proper foundation with the need to keep the project
                  moving. Having a clearer process for defining scope, organizing deliverables, and managing implementation would have made the
                  experience considerably smoother. While I am glad I took the initiative to address those underlying issues, I’d approach the
                  delivery differently today, with more defined milestones, clearer ownership, and a better plan for putting everything into
                  practice.
                </p>
              </dd>
            </div>
          </dl>
        </Band>
      </article>
      <NextCase title="Vitality" href="/work/vitality" count="01 of 9" />
    </>
  );
}
