import cx from "classnames";
import { Band, Col, Copy, NextCase, Opening, Row, Statement, kit } from "@/components/Case";
import { Painting } from "@/components/Deck";
import Figure from "@/components/Figure";
import styles from "./PanDeJamonCase.module.css";

/* The label and menu are set in type here, from the wording on the 2025 originals. */

const MENU = [
  {
    group: "Pan",
    items: [
      { name: "Pan de Jamón", size: "20”", price: "$55", text: "A large, rolled loaf filled with ham, raisins, and green olives" },
      { name: "Medio Pan de Jamón", size: "10”", price: "$35" },
      { name: "Pan de Jamón con queso", size: "10” | 20”", price: "$65" },
    ],
  },
  {
    group: "Panecillos",
    items: [
      { name: "Panecillos de Jamón", size: "12", price: "$35", text: "12 hambread rolls filled with ham, raisins, and green olives" },
      { name: "Panecillos de Jamón con queso", size: "12", price: "$35" },
    ],
  },
];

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
              <Statement as="h2">It had to make sense to somebody who’d never heard of it.</Statement>
            </Col>
            <Col at={8} span={5}>
              <Copy>
                <p>
                  The buyers were families and holiday hosts, busy households and people looking for a gift. Some of them grew up with this bread. Others were reading the name for the first time.
                </p>
                <p>So the label says hambread, and the menu says what’s inside. On the menu the bread keeps its real name.</p>
              </Copy>
            </Col>
          </Row>
        </Band>

        <Band tone="tan">
          <Row>
            <Col at={1} span={7}>
              <div className={styles.label}>
                <p className={styles.brand}>Abuelita’s Hambread</p>
                <p className={styles.tagline}>Baked with Love. Shared with Tradition.</p>
                <p className={styles.year}>2025</p>
              </div>
            </Col>
            <Col at={9} span={4} className={styles.beside}>
              <h2 className={cx("text-display", kit.title, kit.titleSmall)}>The label</h2>
              <Copy>
                <p>
                  “Hambread” does the explaining. “Abuelita” says whose recipe it feels like. The label goes on a gift, so I kept it close to a handwritten tag: a name, one line and the year.
                </p>
                
              </Copy>
            </Col>
          </Row>
        </Band>

        <Band>
          <Row>
            <Col at={1} span={4}>
              <h2 className={cx("text-display", kit.title, kit.titleSmall)}>The menu</h2>
              <Copy>
                <p>
                  Two shapes, a whole loaf or a dozen rolls, and each one comes with cheese if you want it. Under the first item of each group is a
                  line that says what’s inside, so nobody has to ask before they order.
                </p>
                <p>Orders are placed ahead and picked up locally.</p>
              </Copy>
            </Col>
            <Col at={6} span={7}>
              <Figure caption="Label and menu, rebuilt for this page from the wording on the 2025 originals.">
                <div className={styles.menu}>
                  {MENU.map((section) => (
                    <section key={section.group}>
                      <h3>{section.group}</h3>
                      <ul>
                        {section.items.map((item) => (
                          <li key={item.name}>
                            <span>{item.name}</span>
                            <span>{item.size}</span>
                            <span>{item.price}</span>
                            {item.text && <p>{item.text}</p>}
                          </li>
                        ))}
                      </ul>
                    </section>
                  ))}
                </div>
              </Figure>
            </Col>
          </Row>
        </Band>

        <Band tone="ink">
          <Row>
            <Col at={1} span={3}>
              <h2 className="text-subhead">The plan had four steps</h2>
              <ol className={cx("text-body", styles.plan)}>
                <li>Tasting</li>
                <li>Branding and packaging</li>
                <li>Marketing</li>
                <li>Launch</li>
              </ol>
            </Col>
            <Col at={5} span={8}>
              <Statement>From one kitchen to the whole block.</Statement>
              <p className={cx("text-body", styles.after)}>
                The tasting came before any design work. The branding line in the budget
                was $0. My note next to it says “I can do this for free!”
              </p>
            </Col>
          </Row>
        </Band>
      </article>
      <NextCase title="A house in Phoenix" href="/personal/phoenix-home" count="Personal 2 of 7" />
    </>
  );
}
