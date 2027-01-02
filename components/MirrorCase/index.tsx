import cx from "classnames";
import { Band, Col, Copy, NextCase, Opening, Row, Statement, Table, kit } from "@/components/Case";
import { Painting } from "@/components/Deck";
import Figure from "@/components/Figure";
import styles from "./MirrorCase.module.css";

/* The screens are rendered from Bri's own high-fidelity files. The cakes and names in them are samples. */

const IMG = "/images/personal/mirror-study";

const CHANGES = [
  ["They couldn’t find how to change a recipe.", "Every part of the cake has its own Change recipe button."],
  ["The bake log came up right after a long bake.", "It’s optional now. Each saved cake has a small link for adding notes."],
  ["They didn’t know where to go next.", "There were improvements made in the flow to guide the user."],
  ["New bakers may not own a springform pan or a mixer.", "The shopping list covers equipment too, and gives a stand-in for each tool."],
];

export default function MirrorCase() {
  return (
    <>
      <article>
        <Opening meta="Personal / App and method / 2026" title={["Elevate your", "cake game."]} back={{ label: "Personal work", href: "/personal" }} className={styles.opening}>
          <p className={cx("text-body", styles.lede)}>
            I love to bake, and I challenge myself to make complicated entremet-style desserts. I want other people to be able to do the same, so I
            designed and built an app that plans the cake with them.
          </p>
          <div className={styles.disc} aria-hidden="true">
            <Painting src="mirror" eager />
          </div>
        </Opening>

        <Band>
          <Row>
            <Col at={1} span={6}>
              <Statement as="h2">An entremet is a mousse cake with other layers set inside it.</Statement>
            </Col>
            <Col at={8} span={5}>
              <Copy>
                <p>
                  That means three or four recipes for one cake. The sponge is from one site and the filling is from a cookbook, and each one was
                  written for a different pan.
                </p>
                <p>
                  Coming up with ideas is the easy part. It’s hard to know which recipes you can trust, how much of each one to make, and when to
                  start.
                </p>
              </Copy>
            </Col>
          </Row>
        </Band>

        <Band title="Cake Builder" tone="tan">
          <Row>
            <Col at={1} span={7}>
              <Figure
                src={`${IMG}/home.webp`}
                alt="The Cake Builder home screen. Saved cakes sit in a bakery display case, each drawn with a slice cut out so the layers show."
              />
            </Col>
            <Col at={9} span={4} className={styles.beside}>
              <Copy>
                <p>
                  You can start from what you already know, answer a few questions about who the cake is for, or open a blank builder and stack the
                  parts yourself.
                </p>
                <p>It does layer cakes, cupcakes, entremets, cheesecakes, tarts, bundts and roll cakes.</p>
              </Copy>
            </Col>
          </Row>
        </Band>

        <Band title="How it helps">
          <Row>
            <Col at={1} span={4} className={styles.beside}>
              <h3 className={kit.intro}>It plans the layers</h3>
              <p className="text-body">
                You pick the type of cake, how many people it’s for and the flavors. The app suggests what goes inside, and you can add, move or
                remove any layer.
              </p>
            </Col>
            <Col at={6} span={7}>
              <Figure src={`${IMG}/layers.webp`} alt="The layer step. A cross-section lists buttercream, sponge, syrup, a raspberry insert and filling, in order, with the thickness of each." className={styles.screen} />
            </Col>
          </Row>
          <Row>
            <Col at={1} span={7}>
              <Figure src={`${IMG}/recipe.webp`} alt="The recipes, scaled for the pans. Lines from a real recipe have a green mark and assumptions have a dashed underline and a question mark." className={styles.screen} />
            </Col>
            <Col at={9} span={4} className={styles.beside}>
              <h3 className={kit.intro}>It tells you what to trust</h3>
              <p className="text-body">
                The recipes are scaled to your pans. If a line came from a recipe a person wrote, it’s marked. If the AI assumed it, it’s marked
                differently, and you can tap it to see why.
              </p>
            </Col>
          </Row>
          <Row>
            <Col at={1} span={4} className={styles.beside}>
              <h3 className={kit.intro}>It spreads out the work</h3>
              <p className="text-body">
                The timeline counts back from the day you’re serving the cake. You can bake it over one, two or three days, and it warns you about
                parts that need hours to set.
              </p>
            </Col>
            <Col at={6} span={7}>
              <Figure src={`${IMG}/timeline.webp`} alt="The bake timeline: two days before, the day before and serving day, each with its own checklist." className={styles.screen} />
            </Col>
          </Row>
        </Band>

        <Band title="The research" tone="sand">
          <Row>
            <Col at={1} span={5}>
              <h3 className="text-subhead">On myself</h3>
              <p className={cx("text-display", styles.count)}>10 of 14</p>
              <p className={cx("text-data", kit.quiet)}>of my assumptions were right</p>
              <Copy className={styles.after}>
                <p>
                  I called it a mirror study, because I was the designer and the user. For six rounds I wrote down what I expected, then compared it
                  with what happened.
                </p>
                <p>
                  I had started with the shape of the cake, but people ask for a flavor. I also thought the view from the outside was enough, and the
                  one I needed was the cross-section.
                </p>
              </Copy>
            </Col>
            <Col at={7} span={6}>
              <h3 className="text-subhead">On others</h3>
              <p className={cx("text-display", styles.count)}>2 of 7</p>
              <p className={cx("text-data", kit.quiet)}>is how one tester rated it on being worth the effort</p>
              <Copy className={styles.after}>
                <p>
                  Then I gave it to two people who only bake a few times a year. The first one could tell every real source from an assumption, and
                  gave up on logging the bake.
                </p>
                <p>
                  The second one got through it with my help. They trusted the recipes and liked that they were scaled, but couldn’t find
                  how to change one. When I asked if they would use it, the answer was maybe.
                </p>
              </Copy>
            </Col>
          </Row>
        </Band>

        <Band title="What they changed">
          <Table label="What the testing changed" head={["What happened", "What I did"]} columns="1fr 1fr" rows={CHANGES} />
        </Band>

        <Band tone="ink">
          <Statement as="h2" className={styles.quote}>
            As much as I love this concept, not everyone will use it.
          </Statement>
          <p className={cx("text-body", styles.after)}>The people I tested with proved that.</p>
        </Band>

        <Band title="It might become a game" tone="tan">
          <Row>
            <Col at={1} span={4} className={styles.beside}>
              <Copy>
                <p>
                  Casual games about crafts and hobbies are popular right now. If I turn this into one, people who don’t bake could take more
                  interest in it.
                </p>
                <p>I haven’t gotten that far yet. This is what I’ve done so far.</p>
              </Copy>
            </Col>
            <Col at={6} span={7}>
              <Figure src={`${IMG}/type.webp`} alt="The first step, What are you making? Each dessert has its own sticker: layer cake, cupcakes, entremet, cheesecake, tart, bundt and roll cake." className={styles.screen} />
            </Col>
          </Row>
        </Band>
      </article>
      <NextCase title="Designing with Claude" href="/personal/designing-with-ai" count="Personal 6 of 7" />
    </>
  );
}
