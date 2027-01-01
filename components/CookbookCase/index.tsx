import cx from "classnames";
import RecipeCard from "@/app/personal/_components/RecipeCard";
import { Band, Col, Copy, NextCase, Notes, Opening, Pinned, Row, Statement, Table } from "@/components/Case";
import { Painting } from "@/components/Deck";
import Figure from "@/components/Figure";
import styles from "./CookbookCase.module.css";

const IMG = "/images/personal/del-buico-cookbook";

const PAGES = [
  { file: "page-cover.webp", alt: "Wireframe of the cover spread: a name plate, a volume line and three recent recipes" },
  { file: "page-chapters.webp", alt: "Wireframe of the chapter list: eight numbered chapters, filtered by season, cook and occasion" },
  { file: "page-recipe.webp", alt: "Wireframe of a recipe page: who it came from, a quantity scaler, steps, a margin note and who last cooked it" },
];

const MODEL = [
  ["Who it came from", "A line of text", "Who taught you, where, what year, and who copied it out"],
  ["Ingredients", "One text box", "Rows of quantity, unit and item, so the recipe can be doubled"],
  ["Directions", "One text box", "Ordered steps, one instruction each"],
  ["Notes", "One text box with no limit", "One short margin note, the only free text left"],
  ["The original card", "Nowhere to put it", "A scan, kept next to the typed page"],
  ["Who cooks it", "Not recorded", "Names, and the last time it was made"],
  ["Chapters", "24 fixed groups, 7 of them empty", "8 to start, and you can add one while you write"],
];

export default function CookbookCase() {
  return (
    <>
      <article>
        <Opening meta="Personal / The DelBuiCo Cookbook / App" title={["Just give me", "the recipe."]} back={{ label: "Personal work", href: "/personal" }} />
        <div className={styles.table}>
          <Painting src="cookbook" eager />
          <div className={styles.card}>
            <RecipeCard />
          </div>
        </div>

        <Band>
          <Row>
            <Col at={1} span={6}>
              <Statement as="h2">I was tired of recipe blogs.</Statement>
            </Col>
            <Col at={7} span={5}>
              <Copy>
                <p>
                  The ads reload, my phone overheats, and half the page is AI filler, so I made my family one place for the food we actually cook.
                  It’s Haitian, Venezuelan, American, Asian and whatever else we’ve adopted along the way.
                </p>
                <p>
                  The first version failed. Everyone sent their recipes to me instead of adding them, so I became the family typist. In 2026, right
                  before the holidays, I used AI and integration tools to rebuild it bigger, better and faster.
                </p>
              </Copy>
            </Col>
          </Row>
        </Band>

        <Band title="The form comes first" tone="sand">
          <Row>
            <Col at={1} span={3}>
              <Notes
                items={[
                  { title: "The “Joy of Cooking”", text: "You can add a chapter while you’re writing. The first version had 24 fixed ones." },
                  { title: "Photograph the card", text: "The handwriting is the heirloom, so the scan stays next to the typed page." },
                  { title: "Steps, one at a time", text: "A paste gets split into ordered steps, so the page comes out readable." },
                ]}
              />
            </Col>
            <Col at={4} span={9}>
              <Figure caption="Wireframe, with a made-up family and a made-up recipe.">
                <Pinned
                  src={`${IMG}/form.webp`}
                  alt="The form for a new recipe: title, who taught you, chapters, ingredients, steps, a photo, a scan of the card and a margin note"
                  width={1103}
                  height={767}
                  pins={[
                    { n: 1, x: 54, y: 56.5 },
                    { n: 2, x: 73, y: 41 },
                    { n: 3, x: 36.5, y: 62.5 },
                  ]}
                />
              </Figure>
            </Col>
          </Row>
        </Band>

        <Band title="Who taught you?">
          <Row>
            <Col at={1} span={8}>
              <img src={`${IMG}/provenance.webp`} alt="A recipe title. Under it: from Teresa, Bari, 1958, copied out by Marco." loading="lazy" className={styles.wide} />
            </Col>
            <Col at={9} span={4} className={styles.low}>
              <p className="text-body">
                It asks before it asks anything else. Who, where and what year go right under the title. The only time you’ll ever get that answer is
                while somebody is sitting there typing.
              </p>
            </Col>
            <Col at={3} span={6}>
              <img src={`${IMG}/margin-note.webp`} alt="The margin note on a recipe page, in the cook’s own words" loading="lazy" className={styles.wide} />
            </Col>
            <Col at={9} span={4} className={styles.low}>
              <p className="text-body">
                Free text gets one home, and it’s called the margin note. “Nobody is allowed to skip this” is most of the reason to keep the recipe at
                all.
              </p>
            </Col>
          </Row>
        </Band>

        <Band tone="stone">
          <div className={styles.pages} role="region" aria-label="Three wireframes, scroll sideways on a phone" tabIndex={0}>
            {PAGES.map((page) => (
              <img key={page.file} src={`${IMG}/${page.file}`} alt={page.alt} loading="lazy" />
            ))}
          </div>
          <p className={cx("text-body", styles.under)}>
            The cover, the chapter list and a recipe page. The look comes from The Joy of Cooking, the oldest cookbook we own (the cover is gone and the
            pages are brown).
          </p>
        </Band>

        <Band title="What a recipe is">
          <Table
            label="What the first version stored, next to what a recipe is"
            head={["Field", "First version", "Now"]}
            columns="3fr 4fr 5fr"
            rows={MODEL}
          />
          <p className={cx("text-body", styles.under)}>
            The first version stored dishes. This one also stores who cooks them. A box of free text accepts a paste, but it can’t ask a question.
          </p>
        </Band>

        <Band title="Print the book" tone="tan">
          <Row>
            <Col at={1} span={6}>
              <Statement>The site exists because paper failed, and a website fails differently.</Statement>
            </Col>
            <Col at={8} span={5}>
              <Copy>
                <p>
                  A domain lapses. An account only two people can open gets lost. Until the book prints, this is a better-looking single point of
                  failure than the drawer was.
                </p>
                <p>
                  What I’d do differently is small and annoying: write one recipe by hand, in the schema, on paper, before building anything. Ten
                  minutes with the pernil would have found every problem on this page.
                </p>
              </Copy>
            </Col>
          </Row>
        </Band>
      </article>
      <NextCase title="Pan de Jamón" href="/personal/pan-de-jamon" count="Personal 1 of 7" />
    </>
  );
}
