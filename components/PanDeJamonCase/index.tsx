import cx from "classnames";
import { Band, Col, Copy, NextCase, Opening, Row, Statement, kit } from "@/components/Case";
import { Painting } from "@/components/Deck";
import Figure from "@/components/Figure";
import styles from "./PanDeJamonCase.module.css";

/* The label, the menu and the plan pages are exports of Bri's 2025 originals.
   The plan's financial page stays out. */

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

        <Band tone="tan">
          <Row>
            <Col at={1} span={7}>
              <Figure
                src={`${IMG}/label.webp`}
                alt="The 2025 label. A sepia portrait of a smiling older woman, then Abuelita’s Hambread, Baked with Love, Shared with Tradition."
                caption="The label, 2025"
              />
            </Col>
            <Col at={9} span={4} className={styles.beside}>
              <h2 className={cx("text-display", kit.title, kit.titleSmall)}>The label</h2>
              <p className="text-body">
                Many of the loaves are given as gifts, so the label is simple. It has a portrait, the name, one line and the year.
              </p>
            </Col>
          </Row>
        </Band>

        <Band>
          <Row>
            <Col at={1} span={4} className={styles.beside}>
              <h2 className={cx("text-display", kit.title, kit.titleSmall)}>The menu</h2>
              <Copy>
                <p>You can order a whole loaf, a half loaf or a dozen rolls, with or without cheese. The names stay in Spanish and the line under each one says what’s inside.</p>
                <p>Orders are placed ahead and picked up locally.</p>
              </Copy>
            </Col>
            <Col at={6} span={7}>
              <Figure
                src={`${IMG}/menu.webp`}
                alt="The 2025 menu card. Pan de Jamón 20 inch, $55. Medio Pan de Jamón 10 inch, $35. Pan de Jamón con queso, $65. Panecillos de Jamón, 12 for $35. Panecillos de Jamón con queso, 12 for $35."
                caption="The menu card, 2025"
              />
            </Col>
          </Row>
        </Band>

        <Band title="The plan" tone="stone">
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
