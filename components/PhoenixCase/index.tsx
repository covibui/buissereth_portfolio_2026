import BeforeAfter from "@/app/personal/_components/BeforeAfter";
import { Band, Col, Copy, NextCase, Notes, Opening, Pinned, Row, Statement, Table, kit } from "@/components/Case";
import Figure from "@/components/Figure";
import cx from "classnames";
import styles from "./PhoenixCase.module.css";

/* The owner and the address stay private: no name, no street, no lot, no photo of
   the real house. The yard plan is cropped and its labels are masked for that. */

const IMG = "/images/personal/phoenix-home";

const LAYERS = [
  { name: "Foundational", text: "The big pieces that decide how a room is used." },
  { name: "Mid", text: "The smaller pieces that tie those together." },
  { name: "Accent", text: "The details, added last." },
];

export default function PhoenixCase() {
  return (
    <>
      <article>
        <Opening meta="Personal / Interiors and yard / 2025" title={["A house", "in Phoenix"]} back={{ label: "Personal work", href: "/personal" }} className={kit.flushBottom}>
          <p className={cx("text-body", styles.lede)}>
            Someone in my family bought a house and couldn’t picture living in it. The yard was bare dirt and a pool.
          </p>
        </Opening>
        <div className={styles.slider}>
          <BeforeAfter />
        </div>

        <Band>
          <Row>
            <Col at={1} span={7}>
              <Statement as="h2">I gave myself a crash course in landscaping.</Statement>
            </Col>
            <Col at={8} span={5}>
              <Copy>
                <p>
                  I made a great effort to learn landscaping, landscape architecture, how to read and make blueprints, and how to plan the
                  space.
                </p>
                <p>My sketch was handed off to contractors for quotes. I successfully learned a new skill.</p>
              </Copy>
              <p className={cx("text-data", kit.quiet, styles.note)}>A Gauguin stands in for the real yard. The home and its owner stay private.</p>
            </Col>
          </Row>
        </Band>

        <Band title="The yard" tone="stone">
          <Row>
            <Col at={1} span={7}>
              <Figure caption="The sketch I handed off to contractors for quotes. Address and lot details are removed.">
                <Pinned
                  src={`${IMG}/yard-plan.webp`}
                  alt="Plan of the backyard from above, with the pool, turf, patio and planting beds around the house"
                  width={1208}
                  height={1211}
                  pins={[
                    { n: 1, x: 8.5, y: 60 },
                    { n: 2, x: 27, y: 24 },
                    { n: 3, x: 62, y: 20 },
                    { n: 4, x: 38, y: 37 },
                    { n: 5, x: 91, y: 53 },
                    { n: 6, x: 87, y: 79 },
                    { n: 7, x: 23, y: 6 },
                  ]}
                />
              </Figure>
            </Col>
            <Col at={8} span={5}>
              <Notes
                items={[
                  { title: "Side path", text: "Stepping stones through gravel, beside a planting bed that runs the length of the wall." },
                  { title: "Turf", text: "A curved lawn, kept to the corner beside the pool." },
                  { title: "Pool", text: "The pool and the deck around it were already there, and both stay." },
                  { title: "Pergola", text: "The deck extends to hold a seating area that faces the pool." },
                  { title: "Dining and kitchen", text: "A table under the covered patio, next to an outdoor kitchen on new decking." },
                  { title: "Gate side", text: "Trees and low planting along the wall, with lights on the way in." },
                  { title: "Pool equipment", text: "A simple wall, easy to build at home, hides it in the far corner." },
                ]}
              />
            </Col>
          </Row>
        </Band>

        <img src={`${IMG}/entry-night.webp`} alt="Render of the side entry at night, with lights set between the pavers" width={954} height={774} loading="lazy" className={styles.bleed} />
        <Band>
          <div className={styles.renders}>
            <Figure src={`${IMG}/pool.webp`} alt="Render of the pool with planting along the wall behind it" caption="The pool, with the hedge behind it" />
            <Figure src={`${IMG}/patio.webp`} alt="Render of the patio with seating" caption="The patio, planned around their own furniture" />
            <Figure src={`${IMG}/turf.webp`} alt="Render of the turf area" caption="The turf" />
            <Figure src={`${IMG}/kitchen.webp`} alt="Render of the outdoor dining and kitchen area" caption="Dining and kitchen" />
          </div>
          <p className={cx("text-body", styles.under)}>
            I built the yard in The Sims 4. It’s a strange tool for a landscape plan, but it shows the yard from eye level, by day and by night and other angles.
          </p>
        </Band>

        <Band title="Built for the heat" tone="olive">
          <Table
            label="Plants and materials"
            head={["What", "Which", "Why"]}
            columns="3fr 5fr 4fr"
            rows={[
              ["Planting", "Native cacti, agave, Texas sage and brittlebush", "They live on very little water."],
              ["Ground", "Natural rock, with pavers that match the existing ones", "Rock doesn’t need water, and the existing pavers can stay."],
              ["Privacy", "Arizona cypress, juniper, Carolina cherry or oleander", "A hedge screens the neighbors without a taller wall."],
              ["Light", "Solar lights in the gaps between pavers", "No wiring to run across the yard."],
              ["Shade", "Outdoor curtains on the west side", "They block the sun in the late afternoon."],
            ]}
          />
        </Band>

        <Band title="The rooms">
          <Row>
            <Col at={1} span={7}>
              <Statement>They already owned good furniture, but it wasn’t arranged into rooms.</Statement>
            </Col>
            <Col at={8} span={5}>
              <p className="text-body">I planned each room around the pieces they had before adding anything new. I worked in three passes.</p>
            </Col>
          </Row>
          <ol className={styles.layers}>
            {LAYERS.map((layer) => (
              <li key={layer.name}>
                <h3 className={kit.intro}>{layer.name}</h3>
                <p className="text-body">{layer.text}</p>
              </li>
            ))}
          </ol>
        </Band>
      </article>
      <NextCase title="Stardew planner" href="/personal/stardew-calculator" count="Personal 3 of 7" />
    </>
  );
}
