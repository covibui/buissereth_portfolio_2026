import type { Metadata } from "next";
import type { CSSProperties } from "react";
import cx from "classnames";
import ArrowLink from "@/components/ArrowLink";
import ContactSlide from "@/components/ContactSlide";
import Deck, { At, Cursor, Half, Painting, SelectionBox, Slide, Thread, after, deck, paintingSource, size } from "@/components/Deck";
import { getSiteConfig } from "@/lib/config";
import { getHomePage, getPointOfView } from "@/lib/pages";
import CaseIndex from "./_components/CaseIndex";
import HubScreen from "./_components/HubScreen";
import TryOn from "./_components/TryOn";
import styles from "./page.module.css";

export async function generateMetadata(): Promise<Metadata> {
  const { frontmatter } = await getHomePage();
  return { title: frontmatter.title, description: frontmatter.description };
}

const headline = cx(deck.type, deck.display);
const light = cx(deck.type, deck.light);
const meta = cx(deck.small, deck.muted);

/** Risk per application, 0 low to 2 high. Illustrative, as the caption says. */
const RISK = [0, 0, 1, 1, 0, 0, 1, 2, 1, 0, 1, 1, 2, 2, 1, 0, 1, 1, 1, 0, 0, 0, 1, 0, 0];

const FINDINGS = [
  { name: "Market", text: "The plan said nobody served this route. Four providers already did.", x: 907, y: 470, pin: [17.9, 43] },
  { name: "Funding", text: "A third of the raise was grant money a private company can’t receive.", x: 1157, y: 470, pin: [43.6, 83.6] },
  { name: "Mileage", text: "Medicaid only pays for miles with a rider. The drive back earned nothing.", x: 907, y: 598, pin: [69.2, 40.6] },
  { name: "Compliance", text: "The route matched a past fraud case, so audits had to be part of the plan.", x: 1157, y: 598, pin: [89.7, 60] },
];

/** In design px from the corner of the "product designer" box. The tail runs on for tall windows. */
const INTRO_LINE =
  "M0 0C36 4 42-38 10-56C-22-72-30-28 16-32C58-36 62-116 125-122C240-132 318-30 360 71C428 230 375 485 255 535C135 575 75 485 143 457C215 435 195 565 115 605C35 645 35 745 35 869V1500";

const FLOW = ["Heuristics", "Personas", "Usability test 1", "Usability test 2", "Two prototypes"];

const MADE = ["Brand identity", "Glow into Summer campaign", "Social templates", "Website design"];

/** Three petals of the logo: a circle with one square corner. The pen starts at the corner. */
const PETALS = [
  "M0.5 0.5H200A199.5 199.5 0 1 1 0.5 200Z",
  "M399.5 0.5V200A199.5 199.5 0 1 1 200 0.5Z",
  "M0.5 399.5V200A199.5 199.5 0 1 1 200 399.5Z",
];

export default async function HomePage() {
  const { frontmatter: pov } = await getPointOfView();
  const config = getSiteConfig();

  return (
    <Deck>
      <Slide id="cover" label="Thoughtful by design" header="clear" className={styles.cover}>
        <div className={styles.stage}>
          <div className={styles.canvas} aria-hidden="true">
            <img {...paintingSource("cover-back")} sizes="(max-aspect-ratio: 1 / 1) 110vw, 100vw" alt="" className={styles.back} fetchPriority="high" />
          </div>
          <h1 className={cx(headline, styles.coverTitle)} style={size(144, 56)}>
            <span className={deck.line}>Thoughtful</span>
            <span className={deck.line}>by design</span>
          </h1>
          <div className={styles.canvas} aria-hidden="true">
            <img {...paintingSource("cover-front")} sizes="(max-aspect-ratio: 1 / 1) 110vw, 100vw" alt="" className={styles.front} />
          </div>
        </div>
        <p className={cx("text-label", styles.coverMeta)}>
          <span>Product design</span> <span>Selected work</span> <span>2026</span>
        </p>
      </Slide>

      <Slide id="introduction" label="Introduction" className={styles.intro}>
        <At x={800} y={320} w={900} h={648} fit="art" className={styles.flower} aria-hidden>
          <Painting src="flower" />
        </At>
        <At x={48} y={112}>
          <p className="text-label">Introduction</p>
        </At>
        <At x={48} y={160} w={792} fit="art">
          <h2 className={cx(light, styles.statement)} style={size(54, 36)}>
            I&rsquo;m a{" "}
            <span className={styles.boxed}>
              product designer.
              <SelectionBox className={styles.boxGrow} />
              {/* One line, measured from the box's corner: round the statement and down to the next slide. */}
              <span className={styles.line} aria-hidden="true">
                <Thread viewBox="0 0 54 54" seconds={4} delay={1300} d={INTRO_LINE} />
              </span>
            </span>{" "}
            I work with big-picture ideas &mdash; and turn it into products, systems, and services to ship.
          </h2>
        </At>
        <At x={48} y={800} w={600}>
          <dl className={styles.roles}>
            <div>
              <dt className="text-label">Now</dt>
              <dd className={deck.body}>Vitality</dd>
              <dd className={deck.body}>Wellgo</dd>
            </div>
            <div>
              <dt className="text-label">Before</dt>
              <dd className={deck.body}>Vital Medical Care &amp; Aesthetics</dd>
              <dd className={deck.body}>EPAM Systems</dd>
            </div>
          </dl>
        </At>
      </Slide>

      <Slide id="work" label="Selected work" className={styles.index}>
        <At x={560} y={0} w={42} h={120} className={cx(deck.deskOnly, styles.indexLine)} aria-hidden>
          <Thread viewBox="0 0 42 120" d="M0 0C0 80 0 120 42 120" />
          <i className={cx(styles.dotEnd, deck.pop)} style={after(1500)} />
        </At>
        <At x={0} y={112} w={336} h={424} className={cx(deck.bleed, styles.numeral)}>
          <Painting src="index-9" />
          <span className={cx(deck.type, deck.display)} style={size(497, 330)}>
            9
          </span>
        </At>
        <At x={48} y={568} w={540}>
          <h2 className={headline} style={size(48, 40, 1.05)}>
            <span className={deck.line}>problems that</span>
            <span className={deck.line}>started as</span>
            <span className={cx(deck.line, deck.accent)}>someone&rsquo;s idea.</span>
          </h2>
        </At>
        <At x={48} y={744} w={456}>
          <p className={cx(deck.body, deck.muted)}>
            My job is to find the real problem inside the mess, then frame it into something a team could actually decide on and build.
          </p>
        </At>
        <At x={618} y={120} w={774} h={792} className={styles.rows}>
          <CaseIndex />
        </At>
      </Slide>

      <Slide id="vmc-aesthetics" label="VMC Aesthetics" className={styles.vmc}>
        <At x={48} y={112} w={250} fit="art">
          <p className={meta}>01 / Branding, Design Systems, Operations / 2025</p>
        </At>
        <div className={styles.vmcArt} aria-hidden="true">
          <At x={0} y={404} w={322} h={408} fit="art" >
            <Painting src="vmc-v" />
          </At>
          <At x={322} y={112} w={372} h={700} fit="art" >
            <Painting src="vmc-m" />
            <span className={cx(styles.picked, deck.fade)} style={after(2600)}>
              <SelectionBox />
            </span>
          </At>
          <At x={694} y={428} w={312} h={384} fit="art" >
            <Painting src="vmc-c" />
          </At>
          <span className={cx(deck.type, deck.display, styles.letters)} style={size(497, 170)}>
            VMC
          </span>
        </div>
        <At x={48} y={836} w={540}>
          <h2 className={headline} style={size(48, 40, 1.05)}>
            <span className={deck.line}>One brand for</span>
            <span className={deck.line}>two specialties</span>
          </h2>
        </At>
        <At x={618} y={836} w={560}>
          <p className={deck.body}>
            Vital Medical Care &amp; Aesthetics is an internal medicine practice and an aesthetics clinic with one front desk. It grew
            fast, and it looked like a different business everywhere it showed up. I built one brand for both sides, then documented
            how the clinic runs.
          </p>
        </At>
        <At x={1230} y={836} w={162}>
          <ArrowLink href="/work/vmc-aesthetics">Read the case</ArrowLink>
        </At>
        <At x={1050} y={112} w={342}>
          <h3 className="text-label">Made with it</h3>
          <ul className={cx(deck.small, styles.made)}>
            {MADE.map((item, index) => (
              <li key={item} className={deck.fade} style={after(1400 + index * 200)}>
                {item}
              </li>
            ))}
          </ul>
        </At>
        <At x={1050} y={620} w={342}>
          <dl className={styles.outcomes}>
            <div className={deck.rise} style={after(2200)}>
              <dt className={cx(deck.body, deck.strong)}>One brand</dt>
              <dd className={deck.small}>Internal medicine and aesthetics use the same logo, type and color.</dd>
            </div>
            <div className={deck.rise} style={after(2500)}>
              <dt className={cx(deck.body, deck.strong)}>Templates</dt>
              <dd className={deck.small}>Safe-zone guides let the staff make their own social posts.</dd>
            </div>
            <div className={deck.rise} style={after(2800)}>
              <dt className={cx(deck.body, deck.strong)}>Procedures</dt>
              <dd className={deck.small}>Booking, billing and cancellations each have a written guide.</dd>
            </div>
          </dl>
        </At>
      </Slide>

      <Slide id="vitality" label="Vitality" className={styles.vitality}>
        <At x={0} y={0} w={1440} h={1024} className={cx(deck.bleed, styles.vitalityArt)}>
          <Painting src="vitality" className={styles.branch} />
          <span className={styles.vitalityShade} />
        </At>
        <At x={-24} y={176} w={1464} enter="wipe" delay={900} className={styles.vitalityTitle}>
          <h2 className={light} style={size(486, 118)}>
            Vitality
          </h2>
        </At>
        <At x={48} y={640} w={420} enter="fade" delay={2300}>
          <p className={deck.small}>02 / Brand &amp; Product Vision / Ongoing</p>
        </At>
        <At x={48} y={672} w={232} enter="rise" delay={2400}>
          <p className={deck.body}>
            Having fixed a practice that grew without a system, the same founder is building the next venture the opposite way &mdash;
            brand, product, and operating model framed before launch, not after.
          </p>
        </At>
        <At x={792} y={788} w={600} enter="rise" delay={2600} className={cx(deck.end, styles.vitalityLine)}>
          <h3 className={headline} style={size(48, 34, 1.05)}>
            <span className={deck.line}>A second venture,</span>
            <span className={deck.line}>designed deliberately</span>
          </h3>
          <ArrowLink href="/work/vitality">Read the case</ArrowLink>
        </At>
      </Slide>

      <Slide id="safe-passage" label="Safe Passage" className={styles.passage}>
        <At x={732} y={64} w={708} h={903} className={styles.panel} aria-hidden data-ground="ink" />
        <At x={48} y={112} w={500}>
          <p className={meta}>03 / Branding, Business and Design Strategy / 2026</p>
        </At>
        <At x={48} y={144} w={560}>
          <h2 className={light} style={size(54, 44)}>
            <span className={deck.line}>Making the case</span>
            <span className={deck.line}>for the journey.</span>
          </h2>
        </At>
        <At x={48} y={280} w={500} className={styles.passageCopy}>
          <p className={deck.body}>
            The project started with a pitch deck, but there was an opportunity to do more than put a presentation together. I helped
            shape the business documentation and give the company its first visual identity, creating a more cohesive and credible
            presence for its introduction to potential investors.
          </p>
          <ArrowLink href="/work/dine-safe-passage">Read the case</ArrowLink>
        </At>
        <At x={48} y={768} w={1344} enter="wipe" delay={2900} className={cx(deck.end, styles.passageName)}>
          <p className={cx(deck.type, deck.display, deck.accent)} style={size(144, 60)}>
            Safe Passage
          </p>
        </At>
        <div className={styles.route}>
          <At x={846} y={112} w={546} h={330} className={cx(deck.bleed, styles.ship)}>
            <Painting src="safe-passage" alt="Painting of a ship in a storm, with four numbered findings pinned to it" />
            {FINDINGS.map((finding, index) => (
              <span
                key={finding.name}
                className={cx("text-data", styles.pin)}
                style={{ left: `${finding.pin[0]}%`, top: `${finding.pin[1]}%`, "--delay": `${500 + index * 550}ms` } as CSSProperties}
                aria-hidden="true"
              >
                {index + 1}
              </span>
            ))}
          </At>
          <ol className={styles.findings}>
            {FINDINGS.map((finding, index) => (
              <li key={finding.name} className={deck.rise} style={after(700 + index * 550)}>
                <span className={cx("text-data", deck.accent)} aria-hidden="true">
                  {index + 1}
                </span>
                <h3 className={cx(deck.body, deck.strong)}>{finding.name}</h3>
                <p className={deck.small}>{finding.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </Slide>

      <Slide id="small-decisions" label="A hundred small decisions" ground="ink" className={styles.decisions}>
        <At x={-102} y={-77} w={1025} h={1230} fit="art" enter="fade" delay={300} className={styles.hands} aria-hidden>
          <Painting src="hands" />
        </At>
        <At x={387} y={714} w={345} h={310} className={deck.deskOnly} aria-hidden>
          <Thread viewBox="0 0 345 181" seconds={2.4} delay={3600} d="M0 0C0 78 41 160 122 129C254 78 345 133 345 181" />
        </At>
        <At x={400} y={176} w={992} enter="fade" delay={500} className={deck.end}>
          <p className={cx(light, deck.run)} style={size(54, 30)}>
            <span className={deck.line}>The difference between good design</span>
            <span className={deck.line}>and great design is rarely one big idea,</span>
            <span className={cx(deck.line, styles.gap)}>it&rsquo;s usually a</span>
          </p>
        </At>
        <h2 className={styles.hundred}>
          <At as="span" x={200} y={470} w={700} className={styles.focus} delay={1400}>
            <span className={cx(deck.type, deck.display, deck.accent, deck.line)} style={size(288, 160)}>
              100
            </span>
          </At>
          <At as="span" x={561} y={488} w={831} className={cx(deck.end, styles.focus)} delay={2100}>
            <span className={cx(deck.type, deck.display, deck.accent, deck.line)} style={size(120, 64, 0.75)}>
              <span className={deck.line}>small</span>
              <span className={deck.line}>decisions</span>
            </span>
          </At>
        </h2>
        <At x={572} y={748} w={820} enter="fade" delay={3600} className={deck.end}>
          <p className={light} style={size(54, 30)}>
            made with care.
          </p>
        </At>
      </Slide>

      <Slide id="point-of-view" label="Point of view" className={styles.pov}>
        <At x={625} y={0} h={100} w={1} className={deck.deskOnly} aria-hidden>
          <Thread viewBox="0 0 1 100" seconds={0.6} delay={100} d="M0 0V100" />
          <i className={cx(styles.dotEnd, deck.pop)} style={after(600)} />
        </At>
        <At x={625} y={892} h={132} w={1} className={deck.deskOnly} aria-hidden>
          <Thread viewBox="0 0 1 132" seconds={0.6} delay={5400} d="M0 0V132" />
          <i className={cx(styles.dotStart, deck.pop)} style={after(5200)} />
        </At>
        <At x={48} y={112} w={560}>
          <h2 className={headline} style={size(96, 64, 0.95)}>
            <span className={deck.line}>Point</span>
            <span className={deck.line}>of view</span>
          </h2>
        </At>
        <div className={styles.petals}>
          {pov.principles.map((principle, index) => (
            <div key={principle.title} className={styles.petal} style={after(600 + index * 800)}>
              <svg viewBox="0 0 400 400" className={styles.outline} aria-hidden="true">
                <path d={PETALS[index]} pathLength={1} />
              </svg>
              <span className={cx("text-data", deck.muted)}>0{index + 1}</span>
              <h3 className={cx(deck.body, deck.strong)}>{principle.title}</h3>
              <p className={deck.body}>{principle.body}</p>
            </div>
          ))}
          <div className={styles.petalArt} aria-hidden="true">
            <div className={styles.morph}>
              <Painting src="petal" />
            </div>
            <SelectionBox />
            <span className={styles.radius}>
              <i />
              <Cursor className={styles.radiusCursor} />
            </span>
          </div>
        </div>
      </Slide>

      <Slide id="security-assessment" label="Security assessment and virtual try-on" ground="ink" className={styles.pair}>
        <Half>
          <At x={48} y={112} w={546} h={392} className={styles.risk}>
            <Painting src="security" alt="Woodblock print under a grid of 25 cells. The darkest orange cells mark the applications to assess first. Illustrative." />
            <span className={styles.heat} aria-hidden="true">
              {RISK.map((level, index) => (
                <i key={index} data-level={level} className={deck.fade} style={after(300 + (2 - level) * 900 + index * 30)} />
              ))}
            </span>
            <span className={cx(styles.worst, deck.fade)} style={after(3200)}>
              <SelectionBox />
            </span>
          </At>
          <At x={618} y={112} w={774}>
            <p className={meta}>04 / An enterprise information-security organization</p>
          </At>
          <At x={618} y={144} w={774}>
            <h2 className={cx(headline, deck.run)} style={size(48, 40, 1.05)}>
              <span className={deck.line}>A sprawling security audit,</span>
              <span className={deck.line}>rebuilt into a tool a team</span>
              <span className={deck.line}>could actually run</span>
            </h2>
          </At>
          <At x={618} y={320} w={774} className={styles.copy}>
            <p className={deck.body}>
              A self-serve risk dashboard that told a growing security team which application to assess next, and why &mdash; replacing
              assessment-by-instinct with a clear, prioritized view of where the real exposure was.
            </p>
            <ArrowLink href="/work/security-assessment-tool">Read the case</ArrowLink>
          </At>
        </Half>
        <Half>
          <span id="virtual-try-on" className={styles.anchor} />
          <At x={276} y={552} w={546}>
            <p className={meta}>05 / A global cosmetics company</p>
          </At>
          <At x={276} y={584} w={560}>
            <h2 className={headline} style={size(48, 40, 1.05)}>
              <span className={deck.line}>See the shade</span>
              <span className={deck.line}>on your own face</span>
              <span className={deck.line}>before you buy it</span>
            </h2>
          </At>
          <At x={276} y={760} w={546} className={styles.copy}>
            <p className={deck.body}>
              Color shows up differently on everybody. I designed a virtual try-on proof of concept for one cosmetics brand, so a
              shopper could compare shades on their own skin tone before committing to one.
            </p>
            <ArrowLink href="/work/virtual-tryon-component-library">Read the case</ArrowLink>
          </At>
          <TryOn />
        </Half>
      </Slide>

      <Slide id="asset-movement" label="Asset movement and branch communication" header="solid" className={styles.pair}>
        <Half>
          <At x={48} y={112} w={624}>
            <p className={meta}>06 / A financial services company</p>
          </At>
          <At x={48} y={144} w={624}>
            <h2 className={cx(headline, deck.run)} style={size(48, 40, 1.05)}>
              <span className={deck.line}>How assets</span>
              <span className={deck.line}>really move</span>
            </h2>
          </At>
          <At x={48} y={272} w={624} className={styles.copy}>
            <p className={deck.body}>
              I worked on the overhaul of an internal system that financial advisors use to move assets. I joined for nine months, in the
              delivery phase, and designed everything for one type of asset transfer.
            </p>
            <ArrowLink href="/work/asset-movement-delivery">Read the case</ArrowLink>
          </At>
          <At x={720} y={64} w={720} h={452} className={cx(deck.bleed, styles.map)}>
            <Painting src="route" alt="Japanese landscape print with two routes drawn over it: a straight first draft, and the longer one after feedback" />
            <svg viewBox="0 0 720 452" className={styles.routes} aria-hidden="true">
              {/* A dashed line can't draw itself, so a solid one uncovers it. */}
              <mask id="documented-pen" maskUnits="userSpaceOnUse" x="0" y="0" width="720" height="452">
                <path d="M56 388L656 112" className={styles.pen} pathLength={1} />
              </mask>
              <path d="M56 388L656 112" className={styles.documented} mask="url(#documented-pen)" />
              <path d="M56 388C180 416 290 396 380 366C520 326 570 286 490 258C420 236 570 166 656 112" className={styles.actual} pathLength={1} />
              {[[56, 388], [380, 366], [490, 258], [656, 112]].map(([left, top], index) => (
                <circle key={left} cx={left} cy={top} r={9} className={cx(styles.stop, deck.pop)} style={after([200, 2700, 3500, 4300][index] ?? 0)} />
              ))}
            </svg>
            <span className={cx("text-data", styles.tag, deck.fade)} style={{ left: "29%", top: "60%", ...after(1200) }}>
              First draft
            </span>
            <span className={cx("text-data", styles.tag, styles.tagAccent, deck.fade)} style={{ left: "72%", top: "71%", ...after(3600) }}>
              After feedback
            </span>
          </At>
        </Half>
        <Half>
          <span id="branch-communication" className={styles.anchor} />
          <At x={0} y={516} w={720} h={451} className={cx(deck.bleed, styles.threads)}>
            <Painting src="branch" />
            <ul>
              <li style={after(600)}>
                <Comment who="Branch associate" text="My scanner isn’t detected. Who do I ask?" />
                <Comment who="Home office" text="Send it to us from the hub. We answer in about 30 minutes." />
              </li>
              <li style={after(1900)}>
                <Comment who="Home office" text="A stock split affects some of your clients. I added 34 tasks to your list." />
              </li>
              <li style={after(3200)}>
                <Comment who="Branch associate" text="Found it in the hub. No call needed." />
              </li>
            </ul>
          </At>
          <At x={768} y={552} w={624}>
            <p className={meta}>07 / A financial services institution</p>
          </At>
          <At x={768} y={584} w={624}>
            <h2 className={headline} style={size(48, 40, 1.05)}>
              <span className={deck.line}>How a branch gets</span>
              <span className={deck.line}>an answer from</span>
              <span className={deck.line}>the home office</span>
            </h2>
          </At>
          <At x={768} y={760} w={624} className={styles.copy}>
            <p className={deck.body}>
              Getting help from the home office depended on who picked up. I designed three scenarios: an associate finds the answer
              alone, a harder question goes to the home office, and one notice reaches every branch with its tasks attached.
            </p>
            <ArrowLink href="/work/branch-communication-vision">Read the case</ArrowLink>
          </At>
        </Half>
      </Slide>

      <Slide id="content-hub" label="Content hub and UX research" header="solid" className={styles.pair}>
        <Half>
          <At x={0} y={88} w={336} h={420} className={cx(deck.bleed, styles.numeral)} aria-hidden>
            <Painting src="hub-8" />
            <span className={cx(deck.type, deck.display)} style={size(497, 280)}>
              8
            </span>
          </At>
          <At x={384} y={112} w={284} h={396}>
            <HubScreen />
          </At>
          <At x={732} y={112} w={660}>
            <p className={meta}>08 / An enterprise organization</p>
          </At>
          <At x={732} y={144} w={660}>
            <h2 className={cx(headline, deck.run)} style={size(48, 40, 1.05)}>
              <span className={deck.line}>One search across</span>
              <span className={deck.line}>every research team</span>
            </h2>
          </At>
          <At x={732} y={272} w={660} className={styles.copy}>
            <p className={deck.body}>
              Independent research teams kept their work in different places, so other teams couldn&rsquo;t find it. We left the files
              where they were and put one search on top. Leaders get the overview, and researchers can open the documents behind it. I
              designed the screens and built the final prototype.
            </p>
            <ArrowLink href="/work/internal-content-hub">Read the case</ArrowLink>
          </At>
        </Half>
        <At x={48} y={530} w={1344} className={cx(deck.deskOnly, styles.rule)} aria-hidden />
        <Half>
          <span id="ux-research" className={styles.anchor} />
          <At x={48} y={552} w={660}>
            <p className={meta}>09 / A major cloud-data platform</p>
          </At>
          <At x={48} y={584} w={700}>
            <h2 className={cx(headline, deck.run)} style={size(48, 40, 1.05)}>
              <span className={deck.line}>Testing a cloud service</span>
              <span className={deck.line}>on people who don&rsquo;t</span>
              <span className={deck.line}>write code</span>
            </h2>
          </At>
          <At x={48} y={760} w={690} className={styles.copy}>
            <p className={deck.body}>
              A small EPAM team and I studied the landing page and sign-up for a cloud data service. We checked it against usability
              heuristics, interviewed people, and ran two rounds of testing. That gave us two personas and a prototype for each.
            </p>
            <ArrowLink href="/work/ux-showcase">Read the case</ArrowLink>
          </At>
          <At x={818} y={584} w={180} h={360}>
            <ol className={cx("text-data", styles.flow)}>
              {FLOW.map((step, index) => (
                <li key={step} className={deck.pop} style={after(500 + index * 600)}>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </At>
          <At x={1098} y={548} w={342} h={419} className={cx(deck.bleed, deck.deskOnly, styles.numeral)} aria-hidden>
            <Painting src="research-9" />
            <span className={cx(deck.type, deck.display)} style={size(497, 280)}>
              9
            </span>
          </At>
        </Half>
      </Slide>

      <ContactSlide config={config} more={{ label: "Personal projects", href: "/personal" }} />
    </Deck>
  );
}

function Comment({ who, text }: { who: string; text: string }) {
  const initials = who === "Home office" ? "HO" : "BA";
  return (
    <div className={styles.comment}>
      <span className={cx("text-data", styles.initials, who === "Home office" && styles.home)} aria-hidden="true">
        {initials}
      </span>
      <p className={deck.small}>
        <strong>{who}</strong> {text}
      </p>
    </div>
  );
}
