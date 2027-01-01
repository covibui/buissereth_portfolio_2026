import type { CSSProperties } from "react";
import cx from "classnames";
import { Band, Col, Copy, NextCase, Opening, Row, Statement, Table, kit } from "@/components/Case";
import { Painting } from "@/components/Deck";
import styles from "./StardewCase.module.css";

/* Prices and days come from Bri's spreadsheet: base price, days to the first harvest. */

const CROPS = [
  { name: "Starfruit", season: "Summer", price: 750, days: 13, again: false },
  { name: "Pineapple", season: "Summer", price: 300, days: 14, again: true },
  { name: "Melon", season: "Summer", price: 250, days: 12, again: false },
  { name: "Ancient Fruit", season: "Spring, summer, fall", price: 550, days: 28, again: true },
  { name: "Rhubarb", season: "Spring", price: 220, days: 13, again: false },
  { name: "Strawberry", season: "Spring", price: 120, days: 8, again: true },
];

const WINE = [
  { name: "Fruit", price: 550 },
  { name: "Wine", price: 1650 },
  { name: "Wine, with Artisan", price: 2310 },
  { name: "Aged wine, with Artisan", price: 4620 },
];

const gold = (amount: number) => `${amount.toLocaleString("en-US")} g`;

export default function StardewCase() {
  return (
    <>
      <article>
        <Opening meta="Personal / App / Since 2019" title={["Is this worth", "my time?"]} back={{ label: "Personal work", href: "/personal" }} />
        <div className={styles.field}>
          <Painting src="stardew" eager />
          <div className={styles.days} role="img" aria-label="28 days from planting. Pick on day 28.">
            {Array.from({ length: 28 }, (_, index) => (
              <span key={index} className="text-data">
                {index + 1}
                {index === 27 && <b className="text-label">Pick</b>}
              </span>
            ))}
          </div>
        </div>

        <Band>
          <Row>
            <Col at={1} span={8}>
              <Statement>Every crop in Stardew Valley sells for something and takes some number of days to grow.</Statement>
            </Col>
            <Col at={9} span={4}>
              <p className="text-body">
                I kept a spreadsheet of which ones paid for their time. For a class at Drexel I turned it into an app that worked offline.
              </p>
            </Col>
          </Row>
        </Band>

        <Band tone="sand">
          <h2 className="text-data">The whole formula</h2>
          <p className={cx("text-display", styles.formula)}>550 ÷ 28 = 19.6</p>
          <dl className={styles.terms}>
            <div>
              <dt className="text-subhead">550 g</dt>
              <dd className="text-body">Base price of one Ancient Fruit</dd>
            </div>
            <div>
              <dt className="text-subhead">28 days</dt>
              <dd className="text-body">From planting to the first harvest</dd>
            </div>
            <div>
              <dt className="text-subhead">19.6 g a day</dt>
              <dd className="text-body">What one plant earns for each day you wait</dd>
            </div>
          </dl>
        </Band>

        <Band>
          <h2 className={cx(kit.statement, styles.head)}>Sort by what each day is worth</h2>
          <Table
            label="Six crops by gold a day"
            head={["Crop", "Base price", "Days", "Gold a day", "Season", "After that"]}
            columns="3fr 2fr 1fr 4fr 3fr 3fr"
            rows={CROPS.map((crop) => {
              const daily = crop.price / crop.days;
              return [
                crop.name,
                gold(crop.price),
                crop.days,
                <span key="daily" className={styles.daily}>
                  <i style={{ "--bar": `${(daily / 58) * 100}%` } as CSSProperties} className={cx(crop.name === "Ancient Fruit" && styles.hot)} aria-hidden="true" />
                  {daily.toFixed(1)} g
                </span>,
                crop.season,
                crop.again ? "Keeps producing" : "One harvest",
              ];
            })}
          />
          <p className={cx("text-data", kit.quiet, styles.note)}>First harvest only, at base price, before the cost of the seed.</p>
        </Band>

        <Band tone="tan">
          <Row>
            <Col at={1} span={5}>
              <Statement as="h2">Ancient Fruit comes fourth, and then it keeps going.</Statement>
              <Copy className={styles.after}>
                <p>
                  It’s slow to start, but it keeps producing afterward, in three seasons out of four. It’s also worth a lot more as wine, which a list of crop prices doesn’t show.
                </p>
                <p>
                  So the sheet also counts professions. Tiller adds 10 percent to crops. Artisan adds 40 percent to anything you make from them.
                </p>
              </Copy>
            </Col>
            <Col at={7} span={6}>
              <ol className={styles.wine}>
                {WINE.map((step) => (
                  <li key={step.name} style={{ "--bar": `${(step.price / 4620) * 100}%` } as CSSProperties}>
                    <span className="text-data">{step.name}</span>
                    <i aria-hidden="true" />
                    <span className="text-subhead">{gold(step.price)}</span>
                  </li>
                ))}
              </ol>
            </Col>
          </Row>
        </Band>

        <Band title="The app">
          <Row>
            <Col at={1} span={6}>
              <Statement>The spreadsheet showed everything at once, and I was the only one who could use it.</Statement>
            </Col>
            <Col at={8} span={5}>
              <Copy>
                <p>
                  The class was Interactive App Design, so I rebuilt the sheet as a web app in JavaScript that could be installed and used offline. I
                  modeled the interface on the game’s own menus, because anyone who plays already knows how to read them.
                </p>
                <p>
                  The first pages were static HTML, and every new crop meant editing them by hand. I switched to building the pages from the data.
                  Loading got slower as the list grew, so the class version shipped with a limited set of crops.
                </p>
              </Copy>
            </Col>
          </Row>
        </Band>

        <Band tone="ink">
          <Row>
            <Col at={1} span={4}>
              <h2 className="text-subhead">Where it is now</h2>
              <p className="text-body">
                I still have the school app, but the offline technology it relied on is deprecated. The original spreadsheet still works.
              </p>
            </Col>
            <Col at={6} span={7}>
              <h2 className="text-subhead">What’s next</h2>
              <Statement>A new companion app on the same model, in the same pixel style.</Statement>
            </Col>
          </Row>
        </Band>
      </article>
      <NextCase title="Satisfactory planner" href="/personal/satisfactory-factory-planning" count="Personal 4 of 7" />
    </>
  );
}
