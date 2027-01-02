import type { CSSProperties } from "react";
import cx from "classnames";
import { Band, Col, Copy, Facts, Intro, NextCase, Opening, Row, Statement, kit } from "@/components/Case";
import Figure from "@/components/Figure";
import styles from "./SafePassageCase.module.css";

/* Case 03. The company is called Wellgo now; the pieces here were delivered under
   the retired name, and the page says so. Partner names and financials stay out. */

const IMG = "/images/work/dine-safe-passage";
const quiet = cx("text-data", kit.quiet);

const PILLARS = [
  { name: "Market", text: "The plan said nobody served this route. Four providers already did, one of them run by the Nation itself. It now claims an underserved market, with a table naming every competitor." },
  { name: "Funding", text: "A third of the raise counted on grant money a private company can’t receive." },
  { name: "Mileage", text: "Medicaid only pays for miles with a rider in the van. The drive back earned nothing, so the model now carries a loaded-leg ratio and prints its own worst case." },
  { name: "Compliance", text: "The route matched a past fraud case, so audits had to be part of the plan. That became the reason to pick this provider." },
];

const SLIDES = [
  { file: "dsp-12-deck-03-solution.jpg", alt: "Slide 3: a branded van in a canyon landscape over three commitments" },
  { file: "dsp-13-deck-04-competition.jpg", alt: "Slide 4: how people get moved today, next to what this service wins on" },
];

/** Where the trip breaks down. `at` is the place on the road, as a share of its width. */
const BREAKS = [
  { at: 29.2, name: "No public transit", text: "There isn’t a public route along the 320 miles." },
  { at: 50.9, name: "No ride home", text: "Many households on the Navajo Nation don’t have a vehicle." },
  { at: 70.7, name: "A missed intake bed", text: "The facility isn’t paid for the slot, and the person is at risk of relapse." },
];

const ROAD = ["M60 120C190 60 250 200 372 200", "M412 196C520 170 540 66 664 84", "M704 94C800 132 800 262 930 262", "M970 256C1100 226 1110 120 1284 120"];

/** The 320 miles. On a phone the road runs down the page instead. */
function Road() {
  return (
    <div className={styles.road}>
      <h3 className={cx("text-display", styles.miles)}>320 miles</h3>
      <p className={cx("text-data", styles.start)}>Navajo Nation</p>
      <svg viewBox="0 40 1344 300" aria-hidden="true">
        {ROAD.map((d) => (
          <g key={d}>
            <path d={d} stroke="#1c1a17" strokeWidth="34" />
            <path d={d} stroke="#e8e2d6" strokeWidth="2.5" strokeDasharray="18 14" />
          </g>
        ))}
        <path d="M60 120h0M1284 120h0" stroke="#1c1a17" strokeWidth="52" strokeLinecap="round" />
        <path d="M60 120h0M1284 120h0" stroke="#e8e2d6" strokeWidth="18" strokeLinecap="round" />
        {([[392, 200], [684, 88], [950, 261]] as const).map(([x, y]) => (
          <g key={x}>
            <path d={`M${x - 11} ${y - 11}l22 22M${x + 11} ${y - 11}l-22 22`} stroke="#ea580c" strokeWidth="5" />
            <path d={`M${x} ${y + 34}V340`} stroke="#1c1a17" />
          </g>
        ))}
      </svg>
      <ol>
        {BREAKS.map((item) => (
          <li key={item.name} style={{ "--at": `${item.at}%` } as CSSProperties}>
            <h4 className="text-subhead">{item.name}</h4>
            <p className="text-body">{item.text}</p>
          </li>
        ))}
      </ol>
      <p className={cx("text-data", styles.end)}>Treatment in Phoenix</p>
    </div>
  );
}

const SWATCHES = [
  { name: "Canyon clay", hex: "#C2562F", share: 340, light: true },
  { name: "Desert turquoise", hex: "#1C7C84", share: 260, light: true },
  { name: "Sun gold", hex: "#D9A03C", share: 200 },
  { name: "Sandstone", hex: "#E8DFCF", share: 240 },
  { name: "Basalt", hex: "#2B2A28", share: 220, light: true },
  { name: "Paper", hex: "#F7F4EE", share: 180 },
];

export default function SafePassageCase() {
  return (
    <>
      <article>
        <div className={styles.opening}>
          <img src="/images/reveal/europeana-LPYx__bZvn8-unsplash.jpg" alt="" />
          <Opening
            tone="ink"
            meta="03 / Branding, business strategy, design strategy / 2026"
            title={["Safe", "Passage"]}
            back={{ label: "The archive", href: "/#work" }}
            className={styles.header}
          />
        </div>

        <Band>
          <Row>
            <Col at={1} span={8}>
              <Statement>Non-emergency medical transport for rural people getting to treatment.</Statement>
            </Col>
            <Col at={5} span={4}>
              <Copy>
                <p>Across Arizona and New Mexico, one of the barriers to getting better is distance. You have to get there.</p>
              </Copy>
            </Col>
            <Col at={9} span={4}>
              <Copy>
                <p>
                  I was hired for the brand. Most of my work went into the business behind it, building four strong pillars for the company to stand
                  on before anything reached a lender.
                </p>
              </Copy>
            </Col>
          </Row>
          <Facts
            items={[
              { name: "Role", value: "Brand & Design Strategist" },
              { name: "Team", value: "1 designer, 1 founder" },
              { name: "Region", value: "Arizona, New Mexico" },
              { name: "Stage", value: "Funded" },
            ]}
          />
        </Band>

        <Band title="Four pillars">
          <Row>
            <Col at={8} span={5}>
              <Copy>
                <p>
                  A rider here has almost nothing to go on. There’s no app history and no reviews. There’s a van, a driver, and whatever the thing
                  looks like. So I argued for brand first, while the operations got worked out in parallel.
                </p>
              </Copy>
            </Col>
          </Row>
          <div className={styles.pillars}>
            <ol>
              {PILLARS.map((pillar, index) => (
                <li key={pillar.name}>
                  <span className={cx("text-display", styles.numeral)} aria-hidden="true">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className={cx("text-display", styles.pillar)}>{pillar.name}</h3>
                    <p className="text-body">{pillar.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <Figure
              className={styles.memo}
              src={`${IMG}/four-findings-infographic.webp`}
              alt="Page from the validation memo: four findings on the transport claim, covering regulation, market, funding and unit economics"
              caption="Page from the validation memo behind the four pillars."
            />
          </div>
        </Band>

        <Band title="The money moved" tone="ink">
          <Row>
            <Col at={1} span={4}>
              <Statement>Same money, different door.</Statement>
              <p className={cx("text-body", styles.under)}>
                The Nation holds the grant, and transport is an allowable service under it. So the same dollars come in as contracted revenue instead
                of startup capital. The raise survived. The structure changed.
              </p>
            </Col>
            <Col at={5} span={8}>
              <img
                src={`${IMG}/sources-and-uses.webp`}
                alt="Before and after the correction. Before, a third of the raise is a grant marked ineligible. After, the same line is a tribal subcontract marked contracted revenue."
                width={1000}
                height={680}
                loading="lazy"
                className={styles.full}
              />
            </Col>
          </Row>
        </Band>

        <img
          src={`${IMG}/dsp-10-deck-01-cover.jpg`}
          alt="Cover of the pitch deck: the words Pitch Deck in canyon clay over a black and white photograph"
          width={1600}
          height={898}
          loading="lazy"
          className={styles.full}
        />
        <Band>
          <Row>
            <Col at={1} span={7}>
              <h2 className={cx("text-display", kit.title, styles.tight)}>The pitch</h2>
            </Col>
            <Col at={8} span={5}>
              <p className="text-body">The documents are where the argument was made. The deck is where it was delivered.</p>
            </Col>
          </Row>
          <Road />
          <div className={styles.slides} role="region" aria-label="Two slides from the deck, scroll sideways on a phone" tabIndex={0}>
            {SLIDES.map((slide) => (
              <img key={slide.file} src={`${IMG}/${slide.file}`} alt={slide.alt} width={800} height={450} loading="lazy" />
            ))}
          </div>
          <p className={cx(quiet, styles.note)}>Slides 1, 3 and 4, shown as delivered under the retired name. Slide 2 is redrawn as the map above.</p>
        </Band>

        <Band tone="stone" flush="bottom">
          <img
            src={`${IMG}/application.webp`}
            alt="Side view of a cream passenger van with the door open and a ramp out, the old wordmark in canyon clay on the back panel"
            width={1310}
            height={447}
            loading="lazy"
            className={styles.van}
          />
          <Row>
            <Col at={8} span={5}>
              <p className="text-body">
                The wrap keeps the mark small and the ramp visible. The van has to read as medical transport, not as a shuttle.
              </p>
            </Col>
          </Row>
        </Band>
        <ul className={styles.swatches}>
          {SWATCHES.map((swatch) => (
            <li key={swatch.name} className={cx(swatch.light && styles.light)} style={{ "--share": swatch.share, background: swatch.hex } as CSSProperties}>
              <span className="text-subhead">{swatch.name}</span>
              <span className="text-data">{swatch.hex}</span>
            </li>
          ))}
        </ul>

        <Band>
          <Row>
            <Col at={1} span={4}>
              <h2 className={cx("text-display", kit.title, styles.tight)}>Funded</h2>
            </Col>
            <Col at={5} span={8}>
              <Statement>The pitch worked. The business got its investments.</Statement>
            </Col>
          </Row>
          <Row>
            <Col at={1} span={4}>
              <h3 className="text-subhead">Now called Wellgo</h3>
              <Copy>The company has a new name, Wellgo, and a new look. This study will get another update to show it.</Copy>
            </Col>
            <Col at={5} span={4}>
              <h3 className="text-subhead">The 2027 roadmap</h3>
              <Copy>The goal for 2027 is revenue. The trips are paid through insurance, so profit comes later than the work.</Copy>
            </Col>
            <Col at={9} span={4}>
              <h3 className="text-subhead">What I learned</h3>
              <Intro>You can’t make something look trustworthy on top of a plan a lender will take apart in ten minutes.</Intro>
            </Col>
          </Row>
        </Band>
      </article>
      <NextCase title="Security assessment" href="/work/security-assessment-tool" count="03 of 9" />
    </>
  );
}
