import cx from "classnames";
import RecipeCard from "@/app/personal/_components/RecipeCard";
import { Band, Col, Copy, NextCase, Notes, Opening, Pinned, Row, Statement, Table, kit } from "@/components/Case";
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
  ["Who found it", "One text box", "Its own field, under the title"],
  ["Who has tried it", "Not recorded", "Names, and the last time it was made"],
  ["How we adapted it", "One text box with no limit", "A note on the page"],
  ["Ingredients", "One text box", "Rows of quantity, unit and item, so the recipe can be doubled"],
  ["Directions", "One text box", "Numbered steps"],
  ["Chapters", "24 fixed groups, 7 of them empty", "8 to start, and you can add one while you write"],
];

const SHARING = [
  { title: "Who found it", text: "The person who brought the recipe to the family gets their name on it." },
  { title: "Who has tried it", text: "The page lists who has already cooked it." },
  { title: "How we adapted it", text: "We change things. The note says what we changed, so the next person starts from our version." },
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
                  Everyone sent their recipes to me instead of adding them, because it didn’t work and I became the family
                  typist. In 2026, right before the holidays, I used AI and integration tools to rebuild it bigger, better and faster.
                </p>
              </Copy>
            </Col>
          </Row>
        </Band>

        <Band title="Adding a recipe" tone="sand">
          <Row>
            <Col at={1} span={3}>
              <Notes
                items={[
                  { title: "Chapters", text: "You can add a chapter while you’re writing. The first version had 24 fixed ones." },
                  { title: "The drawings", text: "I filled the cookbook with line art in the style of The Joy of Cooking, generated for this project." },
                  { title: "The steps", text: "Getting a recipe in was a hassle in the previous build, so I optimized this part. Each step is its own line." },
                ]}
              />
            </Col>
            <Col at={4} span={9}>
              <Figure caption="An early wireframe, with a made-up family and a made-up recipe.">
                <Pinned
                  src={`${IMG}/form.webp`}
                  alt="The form for a new recipe: title, who taught you, chapters, ingredients, steps, a photo, a scan of the card and a margin note"
                  width={1103}
                  height={767}
                  pins={[
                    { n: 1, x: 54, y: 56.5 },
                    { n: 2, x: 73, y: 16 },
                    { n: 3, x: 36.5, y: 62.5 },
                  ]}
                />
              </Figure>
            </Col>
          </Row>
        </Band>

        <Band title="Who found it, who tried it">
          <Row>
            <Col at={1} span={6}>
              <Statement>We’re a family of good cooks, and we take recipe sharing seriously.</Statement>
              <img src={`${IMG}/margin-note.webp`} alt="A note on a recipe page: Dad adds a parmesan rind at hour two and takes it out before serving. Nobody is allowed to skip this." loading="lazy" className={cx(styles.wide, styles.noteArt)} />
            </Col>
            <Col at={8} span={5}>
              <dl className={styles.sharing}>
                {SHARING.map((item) => (
                  <div key={item.title}>
                    <dt className={kit.intro}>{item.title}</dt>
                    <dd className="text-body">{item.text}</dd>
                  </div>
                ))}
              </dl>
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

        <Band title="What changed">
          <Table
            label="What the first version stored, next to what the new one stores"
            head={["Field", "First version", "Now"]}
            columns="3fr 4fr 5fr"
            rows={MODEL}
          />
        </Band>

        <Band tone="tan">
          <Row>
            <Col at={1} span={6}>
              <Statement as="h2">It works, and we use it. Simple.</Statement>
            </Col>
            <Col at={8} span={5}>
              <p className="text-body">
                The cookbook is also how I honor my grandfather, who passed in 2026. He was a man whose appetite never failed.
              </p>
            </Col>
          </Row>
        </Band>
      </article>
      <NextCase title="Pan de Jamón" href="/personal/pan-de-jamon" count="Personal 1 of 7" />
    </>
  );
}
