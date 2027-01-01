import type { CSSProperties } from "react";
import type { Metadata } from "next";
import cx from "classnames";
import ArrowLink from "@/components/ArrowLink";
import ContactSlide from "@/components/ContactSlide";
import Deck, { At, Cursor, Painting, SelectionBox, Slide, Thread, after, deck, size } from "@/components/Deck";
import { getSiteConfig } from "@/lib/config";
import { getPersonalPage } from "@/lib/pages";
import BeforeAfter from "./_components/BeforeAfter";
import RecipeCard from "./_components/RecipeCard";
import styles from "./page.module.css";

export async function generateMetadata(): Promise<Metadata> {
  const { frontmatter } = await getPersonalPage();
  return { title: frontmatter.title, description: frontmatter.description };
}

const headline = cx(deck.type, deck.display);
const light = cx(deck.type, deck.light);
const meta = cx(deck.small, deck.muted);

const PLAYGROUND = [
  { href: "#cookbook", art: "play-cookbook", kind: "App", name: "The DelBuiCo Cookbook", x: 720, y: 88, w: 248, h: 194 },
  { href: "#pan-de-jamon", art: "play-pan", kind: "Branding and print", name: "Pan de Jamón", x: 1048, y: 152, w: 344, h: 232 },
  { href: "#phoenix", art: "play-phoenix", kind: "Interiors and yard", name: "A house in Phoenix", x: 608, y: 432, w: 352, h: 186 },
  { href: "#stardew", art: "play-stardew", kind: "App", name: "Stardew profit planner", x: 1104, y: 520, w: 208, h: 208, round: true },
  { href: "#satisfactory", art: "play-satisfactory", kind: "Tool", name: "Satisfactory planner", x: 752, y: 704, w: 184, h: 136 },
  { href: "#mirror-study", art: "mirror", kind: "App and method", name: "Mirror Study App", x: 432, y: 672, w: 152, h: 152, round: true },
  { href: "#claude", art: "play-claude", kind: "Method", name: "Designing with Claude", x: 136, y: 480, w: 152, h: 168 },
];

const FACTORY = [
  { name: "Target", text: "Concrete, 1,440 per minute", x: 665, y: 252 },
  { name: "Machine counts", text: "Limestone in, 2,160 per minute", x: 841, y: 412 },
  { name: "Layout", text: "Something you can build from", x: 961, y: 572 },
  { name: "Transport", text: "Belts, trains, and where they go", x: 861, y: 732 },
];

const STEPS = [
  { name: "Spec", text: "The plan, by me." },
  { name: "Outline", text: "A very specific markdown file, also by me." },
  { name: "Expand", text: "Claude builds from the spec." },
  { name: "QA", text: "I go through all of it until it’s specific again." },
];

export default async function PersonalPage() {
  const config = getSiteConfig();

  return (
    <Deck>
      <Slide id="cover" label="Personal work" header="solid" className={styles.cover}>
        <At x={0} y={64} w={1440} h={736} className={cx(deck.bleed, styles.coverArt)}>
          <Painting src="personal-cover" eager focus="50% 0%" />
        </At>
        <At x={48} y={112} w={400}>
          <p className={cx(deck.small, deck.strong)}>
            Personal work
            <br />
            Seven projects
          </p>
        </At>
        <At x={48} y={176} w={1100} className={styles.coverTitle}>
          <h1 className={headline} style={size(96, 40, 1.05)}>
            <span className={deck.line}>The ideas I frame</span>
            <span className={styles.boxed}>
              when no one
              <SelectionBox tone="ink" className={styles.titleBox} />
              <Cursor className={styles.titleCursor} />
            </span>
            <span className={deck.line}>asked me to.</span>
          </h1>
        </At>
        <At x={48} y={832} w={1344}>
          <p className={light} style={size(54, 32)}>
            Projects I started for myself, my family, or a video game.
          </p>
        </At>
      </Slide>

      <Slide id="playground" label="My Playground" className={styles.playground}>
        <At x={220} y={0} w={1059} h={827} className={deck.deskOnly} aria-hidden>
          <Thread viewBox="0 0 1059 827" seconds={4.2} delay={200} d="M80 0C80 90 340 60 400 180C460 300 680 330 790 250C900 170 1220 330 960 440C700 550 600 380 540 490C480 600 760 640 890 620C840 700 820 800 670 790C520 780 420 720 300 780C180 840 20 860 0 740" />
        </At>
        <At x={48} y={144} w={640}>
          <h2 className={headline} style={size(72, 48, 1)}>
            <span className={deck.line}>My</span>
            <span className={deck.line}>Playground</span>
          </h2>
        </At>
        <ul className={styles.toys}>
          {PLAYGROUND.map((toy, index) => (
            <li
              key={toy.href}
              className={cx(styles.toy, toy.round && styles.round, deck.rise)}
              style={{ "--x": toy.x, "--y": toy.y, "--w": toy.w, "--h": toy.h, ...after(700 + index * 520) } as CSSProperties}
            >
              <a href={toy.href}>
                <span className={styles.toyArt}>
                  <Painting src={toy.art} />
                </span>
                <span className={meta}>
                  0{index + 1}&ensp;{toy.kind}
                </span>
                <span className={cx(deck.body, deck.strong, styles.toyName)}>{toy.name}</span>
              </a>
            </li>
          ))}
        </ul>
      </Slide>

      <Slide id="cookbook" label="The DelBuiCo Cookbook" header="solid" className={styles.split}>
        <At x={0} y={0} w={720} h={905} className={cx(deck.bleed, styles.splitArt)}>
          <Painting src="cookbook" />
        </At>
        <At x={352} y={500} w={352} className={styles.recipe}>
          <RecipeCard />
        </At>
        <At x={816} y={112} w={500}>
          <p className={meta}>01 / The DelBuiCo Cookbook / App</p>
        </At>
        <At x={816} y={144} w={576}>
          <h2 className={headline} style={size(72, 48, 1)}>
            <span className={deck.line}>Just give me</span>
            <span className={cx(deck.line, deck.accent)}>the recipe.</span>
          </h2>
        </At>
        <At x={816} y={312} w={560} className={styles.copy}>
          <p className={deck.body}>
            I was tired of recipe blogs. The ads reload, my phone overheats, and half the page is AI filler before you find out how
            much salt. So I made my family one place for the food we actually cook. It&rsquo;s Haitian, Venezuelan, American, and
            whatever else we&rsquo;ve adopted along the way.
          </p>
          <p className={deck.body}>
            The first version had one problem. Everyone sent their recipes to me instead of adding them, so I became the family
            typist. In the new one you paste a link, take a photo of the card, or type it in yourself.
          </p>
          <ArrowLink href="/personal/del-buico-cookbook">Read the case</ArrowLink>
        </At>
        <At x={816} y={704} w={576} enter="fade" delay={3200} className={styles.quote}>
          <blockquote className={light} style={size(54, 34)}>
            &ldquo;You can not overcook pernil if you do it low and slow.&rdquo;
          </blockquote>
          <p className={meta}>From the pernil page</p>
        </At>
      </Slide>

      <Slide id="pan-de-jamon" label="Pan de Jamón" ground="ink" className={styles.pan}>
        <At x={0} y={196} w={1440} h={828} className={cx(deck.bleed, styles.panArt)}>
          <Painting src="pan-de-jamon" />
          <span className={styles.loaf}>
            <SelectionBox tag="Brioche, standing in for the ham bread" />
          </span>
        </At>
        <At x={48} y={112} w={1344} className={styles.panTitle}>
          <h2 className={headline} style={size(144, 56)}>
            Pan de Jamón
          </h2>
        </At>
        <At x={48} y={272} w={400}>
          <p className={cx(deck.small, deck.muted)}>02 / Branding and print / Every December</p>
        </At>
        <At x={48} y={304} w={340}>
          <p className={deck.body}>
            My stepfather makes pan de jamón, Venezuelan ham bread, for the holidays. It&rsquo;s now a small seasonal side hustle. I
            did the brand, the packaging, the menu card and the gift labels.
          </p>
          <ArrowLink href="/personal/pan-de-jamon" className={styles.read}>Read the case</ArrowLink>
        </At>
      </Slide>

      <Slide id="phoenix" label="A house in Phoenix" header="solid" className={styles.phoenix}>
        <At x={0} y={0} w={1440} h={905} className={cx(deck.bleed, styles.slider)}>
          <BeforeAfter />
        </At>
        <div className={styles.phoenixCopy}>
          <At x={48} y={112} w={400}>
            <p className={deck.small}>03 / Interiors and yard</p>
          </At>
          <At x={48} y={144} w={560}>
            <h2 className={headline} style={size(72, 48, 1)}>
              <span className={deck.line}>A house they</span>
              <span className={deck.line}>couldn&rsquo;t picture</span>
            </h2>
          </At>
          <At x={48} y={312} w={500}>
            <p className={deck.body}>
              Someone in my family bought a house and couldn&rsquo;t picture living in it. The yard was bare dirt and a pool. I
              planned the rooms around the furniture they already owned, then drew the yard so they could see it too.
            </p>
          <ArrowLink href="/personal/phoenix-home" className={styles.read}>Read the case</ArrowLink>
          </At>
        </div>
        <At x={792} y={921} w={600} className={deck.end}>
          <p className={meta}>Gauguin, standing in for the real yard.</p>
        </At>
      </Slide>

      <Slide id="stardew" label="Stardew profit planner" header="solid" className={styles.split}>
        <At x={648} y={0} w={792} h={905} className={cx(deck.bleed, styles.splitArt)}>
          <Painting src="stardew" />
          <div className={styles.days} role="img" aria-label="28 days from planting. Pick on day 28.">
            {Array.from({ length: 28 }, (_, index) => (
              <span key={index} className="text-data" style={after(500 + index * 90)}>
                {index + 1}
                {index === 27 && <b className="text-label">Pick</b>}
              </span>
            ))}
          </div>
        </At>
        <At x={48} y={112} w={400}>
          <p className={meta}>04 / App / Since 2019</p>
        </At>
        <At x={48} y={144} w={600}>
          <h2 className={headline} style={size(72, 48, 1)}>
            <span className={deck.line}>Is this worth</span>
            <span className={cx(deck.line, deck.accent)}>my time?</span>
          </h2>
        </At>
        <At x={48} y={312} w={540}>
          <p className={deck.body}>
            Every crop in Stardew Valley sells for something and takes some number of days to grow. I kept a spreadsheet of which
            ones paid for their time. For a class at Drexel I turned it into an app that worked offline.
          </p>
          <ArrowLink href="/personal/stardew-calculator" className={styles.read}>Read the case</ArrowLink>
        </At>
        <At x={48} y={568} w={540} enter="rise" delay={3100}>
          <p className="text-label">Ancient Fruit</p>
          <p className={cx(light, styles.figure)} style={size(54, 44)}>
            19.6 g a day
          </p>
          <dl className={styles.facts}>
            <Fact value="550 g" name="Base price" />
            <Fact value="28 days" name="To first harvest" />
            <Fact value="550 ÷ 28" name="The whole formula" />
          </dl>
        </At>
      </Slide>

      <Slide id="satisfactory" label="Satisfactory planner" ground="ink" className={styles.split}>
        <At x={600} y={64} w={840} h={841} className={cx(deck.bleed, styles.splitArt)}>
          <Painting src="satisfactory" />
        </At>
        <At x={744} y={280} w={461} h={480} className={deck.deskOnly} aria-hidden>
          <Thread viewBox="0 0 461 480" seconds={3.6} delay={600} d="M0 0L256 0C316 0 316 160 256 160L136 160C76 160 76 320 136 320L416 320C476 320 476 480 416 480L256 480" />
        </At>
        <ol className={styles.nodes}>
          {FACTORY.map((node, index) => (
            <li
              key={node.name}
              className={deck.pop}
              style={{ "--x": node.x, "--y": node.y, ...after([400, 1500, 2700, 3900][index] ?? 0) } as CSSProperties}
            >
              <span className="text-label">{node.name}</span>
              <span className="text-data">{node.text}</span>
            </li>
          ))}
        </ol>
        <At x={48} y={112} w={400}>
          <p className={meta}>05 / Tool / In planning</p>
        </At>
        <At x={48} y={144} w={552}>
          <h2 className={headline} style={size(72, 46, 1)}>
            <span className={deck.line}>One target in.</span>
            <span className={cx(deck.line, deck.accent)}>One factory out.</span>
          </h2>
        </At>
        <At x={48} y={312} w={508} className={styles.copy}>
          <p className={deck.body}>
            <Typed delay={700}>
              Planning a factory in Satisfactory currently requires three tools that do not speak to each other. FICSIT considers this
              character building. Pioneer Bri considers it a defect, and is designing one tool to aid my gameplay.
            </Typed>
          </p>
          <p className={deck.body}>
            <Typed delay={2900}>The Pioneer’s train network has been rebuilt twice. FICSIT has reclassified this as research.</Typed>
          </p>
          <ArrowLink href="/personal/satisfactory-factory-planning" className={styles.read}>Read the case</ArrowLink>
        </At>
        <At x={48} y={704} w={508} enter="fade" delay={4300}>
          <dl className={cx(styles.facts, styles.counts)}>
            <Fact value="195" name="Items" large />
            <Fact value="291" name="Recipes" large />
            <Fact value="459" name="Resource nodes" large />
          </dl>
        </At>
      </Slide>

      <Slide id="mirror-study" label="Mirror Study App" className={styles.mirror}>
        <At x={784} y={112} w={560} h={560} fit="art" enter="pop" className={styles.disc} aria-hidden>
          <Painting src="mirror" />
        </At>
        <At x={48} y={112} w={400}>
          <p className={meta}>06 / App and method / 2026</p>
        </At>
        <At x={48} y={144} w={720}>
          <h2 className={headline} style={size(72, 48, 1)}>
            <span className={deck.line}>I was my own</span>
            <span className={cx(deck.line, deck.accent)}>test subject.</span>
          </h2>
        </At>
        <At x={48} y={312} w={540}>
          <p className={deck.body}>
            I designed and built a cake planner, then tested it for eight rounds. I was the tester for the first six. Before each
            round I wrote down what I expected. Afterward I compared. Ten of my fourteen wireframe assumptions held up. The other four changed the flow.
          </p>
          <ArrowLink href="/personal/mirror-study" className={styles.read}>Read the case</ArrowLink>
        </At>
        <At x={48} y={496} w={640} enter="fade" delay={3600} className={styles.quote}>
          <blockquote className={light} style={size(54, 34)}>
            &ldquo;A 6 out of 7 in usability that needed hand-holding is not a 6.&rdquo;
          </blockquote>
          <p className={meta}>My note on round 8. The tester needed help, so the score didn&rsquo;t count.</p>
        </At>
        <At x={1104} y={852} w={240}>
          <div className={styles.rounds} aria-hidden="true">
            {Array.from({ length: 8 }, (_, index) => (
              <i key={index} className={deck.pop} style={after(900 + index * 380)} />
            ))}
          </div>
          <p className={meta}>8 rounds of testing</p>
        </At>
      </Slide>

      <Slide id="claude" label="Designing with Claude" header="solid" className={styles.split}>
        <At x={720} y={0} w={720} h={905} className={cx(deck.bleed, styles.splitArt)}>
          <Painting src="claude" className={styles.collage} />
          <span className={styles.rotated}>
            <SelectionBox tone="ink" tag="Rotated. On purpose?" />
            <Cursor tone="accent" className={styles.rotatedCursor} />
          </span>
        </At>
        <At x={48} y={112} w={400}>
          <p className={meta}>07 / Method / Ongoing</p>
        </At>
        <At x={48} y={144} w={624}>
          <h2 className={headline} style={size(72, 48, 1)}>
            <span className={deck.line}>Claude is my</span>
            <span className={cx(deck.line, deck.accent)}>junior designer.</span>
          </h2>
        </At>
        <At x={48} y={312} w={540}>
          <p className={deck.body}>
            It works fast but it needs supervision. The first wireframes were slop, so the workflow had to change.
          </p>
          <ArrowLink href="/personal/designing-with-ai" className={styles.read}>Read the case</ArrowLink>
        </At>
        <At x={48} y={432} w={600}>
          <ol className={cx(deck.body, styles.steps)}>
            {STEPS.map((step, index) => (
              <li key={step.name} style={after(1800 + index * 700)}>
                <span className="text-data" aria-hidden="true">
                  {index + 1}
                </span>
                <h3 className={deck.strong}>{step.name}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </At>
      </Slide>

      <ContactSlide config={config} more={{ label: "Selected work", href: "/#work" }} />
    </Deck>
  );
}

/** Types out a notice word by word. The text is whole from the start for screen readers. */
function Typed({ children, delay }: { children: string; delay: number }) {
  return children.split(/\s+/).map((word, index) => (
    <span key={index} className={styles.typed} style={after(delay + index * 55)}>
      {word}{" "}
    </span>
  ));
}

function Fact({ value, name, large }: { value: string; name: string; large?: boolean }) {
  return (
    <div>
      <dt className={meta}>{name}</dt>
      <dd className={large ? light : cx(deck.body, deck.strong)} style={large ? size(54, 44) : undefined}>
        {value}
      </dd>
    </div>
  );
}
