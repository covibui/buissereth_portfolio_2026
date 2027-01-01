import cx from "classnames";
import { Band, Col, Copy, NextCase, Opening, Row, Statement, kit } from "@/components/Case";
import { Painting } from "@/components/Deck";
import Figure from "@/components/Figure";
import styles from "./PanDeJamonCase.module.css";

/* The Pan de Lexi pieces, the order process and the plan pages are exports of Bri's
   originals. The plan's financial page stays out. */

const IMG = "/images/personal/pan-de-jamon";

export default function PanDeJamonCase() {
  return (
    <>
      <article>
        <Opening
          tone="ink"
          meta="Personal / Branding and print / Every December"
          title={["Pan de Jamón"]}
          back={{ label: "Personal work", href: "/personal" }}
          className={kit.flushBottom}
        >
          <p className={cx("text-body", styles.lede)}>
            My stepfather makes pan de jamón, Venezuelan ham bread, for the holidays. It’s now a small seasonal side hustle. I did the brand, the
            packaging, the menu card and the gift labels.
          </p>
        </Opening>
        <div className={styles.art}>
          <Painting src="pan-de-jamon" eager alt="A painted still life with a brioche" />
        </div>

        <Band>
          <Row>
            <Col at={1} span={7}>
              <Statement as="h2">Bringing holiday cheer wrapped in dough</Statement>
            </Col>
            <Col at={8} span={5}>
              <Copy>
                <p>
                  The buyers were families and holiday hosts, busy households and people looking for a gift. Venezuelans grew up with this bread.
                </p>
              </Copy>
            </Col>
          </Row>
        </Band>

        <Band className={styles.blush}>
          <Row>
            <Col at={1} span={4} className={styles.beside}>
              <h2 className={cx("text-display", kit.title, kit.titleSmall)}>The brand</h2>
              <Copy>
                <p>The business is called Pan de Lexi. The logo is a slice of the bread, where you can see the dough rolled around the filling.</p>
                <p>The colors are olive, tan and white. The headings are set in Bona Nova SC and the small text in Noto Sans.</p>
              </Copy>
              <div className={styles.swatches} aria-hidden="true">
                <i />
                <i />
                <i />
              </div>
            </Col>
            <Col at={5} span={4}>
              <Figure
                src={`${IMG}/schedule.webp`}
                alt="The preorder schedule on a blush ground with line drawings of bread. Thanksgiving, November 1 to 20. Christmas, December 1 to 18. New Year’s, December 26 to 29."
                caption="The preorder schedule"
              />
            </Col>
            <Col at={9} span={4}>
              <Figure
                src={`${IMG}/lexi-menu.webp`}
                alt="The Pan de Lexi menu over a photo of a braided loaf. Pan de Jamón 18 inch, $35. Medio Pan de Jamón 9 inch, $27. Extra cream cheese costs $2 or $1."
                caption="The menu"
              />
            </Col>
          </Row>
        </Band>

        <Band title="Three holidays">
          <Row>
            <Col at={1} span={6}>
              <Figure src={`${IMG}/thanksgiving.webp`} alt="Thanksgiving preorder post with autumn leaves and the swirl logo" caption="Thanksgiving post" />
            </Col>
            <Col at={7} span={6}>
              <Figure src={`${IMG}/christmas.webp`} alt="Christmas preorder post in red with holly, snowflakes and the swirl logo in gold" caption="Christmas post" />
            </Col>
          </Row>
          <Row>
            <Col at={1} span={6}>
              <Statement>People preorder for Thanksgiving, Christmas and New Year’s.</Statement>
            </Col>
            <Col at={8} span={5}>
              <Copy>
                <p>
                  Each holiday gets its own colors, and the swirl and the lettering stay the same. I made the posts in English and in Spanish.
                </p>
                <p>I also made a small thank-you card that says gracias and has a code for the Facebook page.</p>
              </Copy>
            </Col>
          </Row>
        </Band>

        <Band title="How an order works" tone="stone">
          <Row>
            <Col at={1} span={6}>
              <Statement>The bread is reserved once the deposit is paid.</Statement>
            </Col>
            <Col at={8} span={5}>
              <Copy>
                <p>
                  Orders come from Facebook Marketplace or from word of mouth. If the order is doable, the customer gets an invoice and pays a
                  deposit, and then the baking starts.
                </p>
                <p>They pay the rest at pickup. I mapped out every step, including what happens when we have to say no or the deposit never comes.</p>
              </Copy>
            </Col>
          </Row>
          <div className={styles.canvas} role="region" aria-label="The order process, scroll sideways on a phone" tabIndex={0}>
            <Figure
              src={`${IMG}/order-process.webp`}
              alt="The order process. A request is checked, invoiced and confirmed, a deposit reserves the bread, the bread is baked and packaged, and the customer is told to pick up and pay. Requests that can’t be filled get a rejection notice."
              caption="The order process"
            />
          </div>
        </Band>

        <Band title="The plan">
          <Row>
            <Col at={1} span={7}>
              <Figure src={`${IMG}/deck-cover.webp`} alt="Cover of the plan: Holiday Project, with three photos of sliced pan de jamón" caption="Cover of the plan, October 2025" />
            </Col>
            <Col at={9} span={4} className={styles.beside}>
              <Copy>
                <p>I also wrote a plan for the season: who would buy it, how they would order it and what it would take to make.</p>
                <p>It had four steps, with a soft launch on November 1st.</p>
              </Copy>
              <ol className={cx("text-body", styles.plan)}>
                <li>Menu and recipe tasting</li>
                <li>Branding and packaging</li>
                <li>Marketing and distribution</li>
                <li>Launch and evaluation</li>
              </ol>
            </Col>
          </Row>
          <div className={styles.canvas} role="region" aria-label="The business model canvas, scroll sideways on a phone" tabIndex={0}>
            <Figure
              src={`${IMG}/deck-canvas.webp`}
              alt="The business model canvas: partners, activities, resources, value, customer relationships, channels, customer segments, costs and revenue streams"
              caption="The business model canvas"
            />
          </div>
          <Row className={styles.samples}>
            <Col at={1} span={5}>
              <Figure
                src={`${IMG}/label.webp`}
                alt="The sample label. A sepia portrait of a smiling older woman, then Abuelita’s Hambread, Baked with Love, Shared with Tradition."
                caption="Sample label from the plan"
              />
            </Col>
            <Col at={6} span={4}>
              <Figure
                src={`${IMG}/menu.webp`}
                alt="The sample menu card: a whole loaf, a half loaf and a dozen rolls, with or without cheese"
                caption="Sample menu from the plan"
              />
            </Col>
            <Col at={10} span={3} className={styles.beside}>
              <p className="text-body">
                The plan had its own label and menu, under the name Abuelita’s Hambread. Many of the loaves are given as gifts, so the label is
                simple. It has a portrait, the name, one line and the year.
              </p>
            </Col>
          </Row>
        </Band>

        <Band tone="ink">
          <Row>
            <Col at={1} span={7}>
              <Statement>From one kitchen to the whole block.</Statement>
            </Col>
            <Col at={9} span={4} className={styles.beside}>
              <p className="text-body">The branding line in the budget was $0. My note next to it says “I can do this for free!”</p>
            </Col>
          </Row>
        </Band>
      </article>
      <NextCase title="A house in Phoenix" href="/personal/phoenix-home" count="Personal 2 of 7" />
    </>
  );
}
