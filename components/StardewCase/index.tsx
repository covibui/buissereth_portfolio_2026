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

/* Ancient Fruit, by what it becomes. Prices are from the sheet, at regular quality. */
const PROCESSED = [
  { name: "Fruit", price: 550, artisan: 0 },
  { name: "Jelly", price: 1150, artisan: 1610 },
  { name: "Wine", price: 1650, artisan: 2310 },
  { name: "Aged wine", price: 3300, artisan: 4620 },
];
const TOP = 4620;

/* Animal products at regular quality. */
const RANCH = [
  { raw: "Egg", price: 50, good: "Mayonnaise", sells: 190, artisan: 266 },
  { raw: "Duck egg", price: 95, good: "Duck mayonnaise", sells: 375, artisan: 525 },
  { raw: "Milk", price: 125, good: "Cheese", sells: 230, artisan: 322 },
  { raw: "Goat milk", price: 225, good: "Goat cheese", sells: 400, artisan: 560 },
  { raw: "Wool", price: 340, good: "Cloth", sells: 470, artisan: 658 },
  { raw: "Truffle", price: 625, good: "Truffle oil", sells: 1065, artisan: 1491 },
];

const percent = (price: number) => `${Math.round((price / 550) * 100)}%`;
const gold = (amount: number) => `${amount.toLocaleString("en-US")} g`;

export default function StardewCase() {
  return (
    <>
      <article>
        <Opening meta="Personal / App / Since 2019" title={["Is this worth", "my time?"]} back={{ label: "Personal work", href: "/personal" }}>
          <p className={cx("text-body", styles.lede)}>
            Stardew Valley is a farming game. You inherit your grandfather’s old farm, quit your office job and move to a small town to fix the
            place up. You grow crops, raise animals, fish, mine and get to know the neighbors.
          </p>
          <p className={cx("text-body", styles.lede)}>
            Each day only has so many hours in it and each season only has 28 days. So how do I optimize the gameplay?
          </p>
        </Opening>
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
            <Col at={1} span={7}>
              <Statement as="h2">I love this game.</Statement>
            </Col>
            <Col at={8} span={5}>
              <Copy>
                <p>
                  I learned that it’s based on numbers, and that they were carefully curated by its creator, Eric Barone, who made the game by
                  himself. Every crop has a price and a number of days it takes to grow.
                </p>
                <p>
                  I started a spreadsheet to find out which ones were worth planting. For a class at Drexel I turned it into an app that worked
                  offline.
                </p>
              </Copy>
            </Col>
          </Row>
        </Band>

        <Band>
          <h2 className={cx(kit.statement, styles.head)}>What a crop earns per day</h2>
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
          <p className={cx("text-data", kit.quiet, styles.note)}>Price divided by days to the first harvest, before the cost of the seed.</p>
        </Band>

        <Band tone="tan">
          <Row>
            <Col at={1} span={4}>
              <Statement as="h2">Ancient Fruit is worth more as wine.</Statement>
              <Copy className={styles.after}>
                <p>
                  Selling the fruit as it is gets you 100 percent of its price. Jelly, wine and aged wine each sell for more, and the sheet tracks
                  how much.
                </p>
                <p>Artisan is a profession you can pick in the game. It adds 40 percent to anything you make from a crop or an animal product.</p>
              </Copy>
            </Col>
            <Col at={6} span={7}>
              <ol className={styles.growth}>
                {PROCESSED.map((step) => (
                  <li key={step.name}>
                    <h3 className="text-subhead">{step.name}</h3>
                    <p className={cx("text-display", styles.percent)}>{percent(step.price)}</p>
                    <span className={styles.track} aria-hidden="true">
                      <i style={{ width: `${(step.price / TOP) * 100}%` }} />
                      {step.artisan > 0 && <i className={styles.extra} style={{ width: `${((step.artisan - step.price) / TOP) * 100}%` }} />}
                    </span>
                    <p className="text-data">
                      {gold(step.price)}
                      {step.artisan > 0 && `, or ${gold(step.artisan)} with Artisan (${percent(step.artisan)})`}
                    </p>
                  </li>
                ))}
              </ol>
            </Col>
          </Row>
        </Band>

        <Band title="Ranching">
          <Row>
            <Col at={1} span={7}>
              <Statement>Ranching is my joy and my stable income, but farming makes more money.</Statement>
            </Col>
            <Col at={8} span={5}>
              <p className="text-body">
                Most crops stop in the winter, but most animals keep producing as long as they’re fed. Each product can go through a machine
                before you sell it, so the sheet tracks both prices.
              </p>
            </Col>
          </Row>
          <div className={styles.ranch}>
            <Table
              label="Animal products, sold as they are and processed"
              head={["Product", "Sold as it is", "Made into", "Sells for", "With Artisan"]}
              columns="3fr 2fr 3fr 2fr 2fr"
              rows={RANCH.map((row) => [row.raw, gold(row.price), row.good, gold(row.sells), gold(row.artisan)])}
            />
          </div>
        </Band>

        <Band title="The app">
          <Row>
            <Col at={1} span={6}>
              <Statement>The spreadsheet is HUGE and not easy to scan.</Statement>
            </Col>
            <Col at={8} span={5}>
              <Copy>
                <p>
                  The class was Interactive App Design, so I rebuilt the sheet as a web app in JavaScript that could be installed and used offline. I
                  modeled the interface in the game’s nostalgic pixel art.
                </p>
                <p>
                  The first pages were static HTML, and every new crop meant editing them by hand. I switched to building the pages from the data.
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
                I still have the school app, but the offline technology it relied on is deprecated. The original spreadsheet still works, and I plan
                to make a new companion app from it in the same pixel style.
              </p>
            </Col>
            <Col at={6} span={7}>
              <h2 className="text-subhead">What’s next</h2>
              <Statement>I’m waiting for another huge content update, or maybe even Haunted Chocolatier, the creator’s upcoming game.</Statement>
            </Col>
          </Row>
        </Band>
      </article>
      <NextCase title="Satisfactory planner" href="/personal/satisfactory-factory-planning" count="Personal 4 of 7" />
    </>
  );
}
