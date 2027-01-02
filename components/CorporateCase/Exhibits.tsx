import type { CSSProperties, ReactNode } from "react";
import cx from "classnames";
import { Bento, Say, Tile } from "./Tiles";
import styles from "./Exhibits.module.css";

/* The drawn figures of cases 04 to 09, one group per case. They are HTML and
   SVG so the text stays sharp, reflows on a phone and can be read aloud. */

const WORK = "/images/work";
const data = "text-data";

/* 04 Security ------------------------------------------------------------- */

const SIGNALS = ["Static code scans", "Training records", "Penetration testing", "Open-source governance", "Build data"];

export function SecurityTiles() {
  return (
    <Bento>
      <Tile label="Security score" tone="ink" cols={5} rows={2}>
        <p className={cx("text-display", styles.score)}>8.1</p>
        <div className={styles.scoreBar} aria-hidden="true" />
        <div className={cx(data, styles.ends)}>
          <span>Now</span>
          <span>9.5 recommended</span>
        </div>
      </Tile>
      <Tile label="Sixteen projects, one in red" cols={4} rows={2}>
        <div className={styles.heat} aria-hidden="true">
          {Array.from({ length: 16 }, (_, index) => (
            <i key={index} className={cx(index === 6 && styles.red, (index === 3 || index === 9) && styles.amber)} />
          ))}
        </div>
      </Tile>
      <Tile label="It reads from the tools they already run" tone="paper" cols={3} rows={2} wide className={styles.chipsTile}>
        <ul className={cx(data, styles.chips)}>
          {SIGNALS.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </Tile>
    </Bento>
  );
}

/* 05 Try-on --------------------------------------------------------------- */

const TRYON = `${WORK}/virtual-tryon-component-library`;
const LIPS = ["#b3202c", "#d9426a", "#c9573a", "#6e2440", "#a8504a", "#8e2f6b"];
const TONES = ["#f3d9c6", "#e3b793", "#c98f66", "#a56a43", "#75452b", "#46291c"];

const fill = (color: string) => ({ background: color }) as CSSProperties;

export function TryOnTiles() {
  return (
    <Bento>
      <Tile label="Four shades, one face" tone="ink" cols={5} rows={3} wide className={styles.facesTile}>
        <ul className={cx(data, styles.faces)}>
          {[1, 2, 3, 4].map((shade) => (
            <li key={shade}>
              <img src={`${TRYON}/face-${shade}.webp`} alt="" width={560} height={560} loading="lazy" />
              <span>
                <i style={fill(LIPS[shade - 1]!)} />
                Shade {shade}
              </span>
            </li>
          ))}
        </ul>
      </Tile>
      <Tile label="The first choice is no shade at all" cols={7} wide>
        <div className={styles.swatches} role="img" aria-label="An empty swatch, selected, followed by six lip colors">
          <svg viewBox="0 0 40 40">
            <circle cx="20" cy="20" r="18.5" fill="none" stroke="#1c1a17" strokeWidth="1.5" />
            <circle cx="20" cy="20" r="14.5" fill="#f4f1ea" stroke="#6b675f" strokeWidth="1.5" />
            <path d="M10 30L30 10" stroke="#6b675f" strokeWidth="1.5" />
          </svg>
          {LIPS.map((color) => (
            <i key={color} style={fill(color)} />
          ))}
        </div>
      </Tile>
      <Tile label="Choose a model" tone="tan" cols={4} rows={2} wide>
        <div className={styles.tones} aria-hidden="true">
          {TONES.map((color) => (
            <i key={color} style={fill(color)} />
          ))}
        </div>
        <p className={cx("text-body", styles.under)}>Six skin tones to try the shades on.</p>
      </Tile>
      <Tile label="What you can try on" tone="paper" cols={3}>
        <div className={styles.parts}>
          {["Lips", "Eyes", "Face"].map((part) => (
            <Say key={part}>{part}</Say>
          ))}
        </div>
      </Tile>
      <Tile label="iOS, Android and desktop" cols={3}>
        <div className={styles.devices} aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
      </Tile>
    </Bento>
  );
}

/* 06 Asset movement -------------------------------------------------------- */

/** The same journey before and after feedback, over the Hokusai print. */
export function Routes() {
  return (
    <div className={styles.routes} role="img" aria-label="Japanese landscape print with two routes over it: a straight first draft, and a longer one with two more stops after feedback">
      <img src="/images/deck/route.webp" alt="" width={1440} height={904} />
      <svg viewBox="0 0 1344 780" aria-hidden="true">
        <path d="M105 684L1225 169" className={styles.draft} />
        <path d="M105 684C336 736 542 699 710 643C971 568 1064 494 915 442C784 400 1064 270 1225 169" className={styles.revised} />
        {([[105, 684], [710, 644], [914, 442], [1225, 169]] as const).map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="17" className={styles.stop} />
        ))}
      </svg>
      <span className={data} style={{ left: "29%", top: "61%" }}>
        First draft
      </span>
      <span className={cx(data, styles.hot)} style={{ left: "71%", top: "72%" }}>
        After feedback
      </span>
    </div>
  );
}

const TURNS = 9;
const STEPS = 24;

/** Nine loops, one for each month. The last one is the accent. */
function loops() {
  const pitch = 606 / (TURNS * 2 * Math.PI);
  const points = Array.from({ length: TURNS * STEPS + 1 }, (_, index) => {
    const turn = (index / STEPS) * 2 * Math.PI;
    const size = 34 + (index / (TURNS * STEPS)) * 30;
    return [18 + pitch * turn - size * Math.sin(turn) * 0.8, 92 - size * Math.cos(turn)] as const;
  });
  const path = (list: typeof points) => `M${list.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L")}`;
  const split = (TURNS - 1) * STEPS;
  return { past: path(points.slice(0, split + 1)), last: path(points.slice(split)), end: points[points.length - 1]! };
}

export function AssetTiles() {
  const { past, last, end } = loops();
  return (
    <Bento>
      <Tile label="Who it’s for" tone="ink" cols={5} rows={2} wide>
        <p className={cx("text-display", styles.big)}>Financial advisors</p>
      </Tile>
      <Tile label="The delivery phase" cols={7} rows={2} wide>
        <svg viewBox="-6 20 738 140" className={styles.loops} aria-hidden="true">
          <path d={past} />
          <path d={last} className={styles.lastLoop} />
          <circle cx={end[0]} cy={end[1]} r="7" />
        </svg>
        <div className={styles.months}>
          <p className={cx("text-display", styles.big)}>9 months</p>
          <ol className={data}>
            {["Talk with the PMs and designers", "Design the change", "Roll it out, then start the next sprint"].map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
      </Tile>
      <Tile label="What I designed for one type of asset transfer" tone="paper" cols={12} wide>
        <div className={styles.three}>
          {["Small changes", "Special use cases", "All of its screens"].map((item) => (
            <Say key={item}>{item}</Say>
          ))}
        </div>
      </Tile>
    </Bento>
  );
}

const Line = ({ width }: { width: number }) => <i className={styles.stub} style={{ width }} />;

function Wire({ step, title, children }: { step: number; title: string; children: ReactNode }) {
  return (
    <li>
      <p className={styles.wireTitle}>
        <span className={data}>{step}</span>
        {title}
      </p>
      <div className={cx(data, styles.window)} aria-hidden="true">
        <div className={styles.windowBar}>
          Move assets
          <span>
            <i />
            <i />
            <i />
          </span>
        </div>
        <div className={styles.windowBody}>{children}</div>
      </div>
    </li>
  );
}

export function Wireframes() {
  return (
    <ol className={styles.wires}>
      <Wire step={1} title="The request">
        {["From", "To", "What is moving"].map((name, index) => (
          <div key={name} className={styles.field}>
            {name}
            <span>{index < 2 ? "Account" : <Line width={140} />}</span>
          </div>
        ))}
        <b className={styles.fake}>Continue</b>
      </Wire>
      <Wire step={2} title="The check">
        {([["From", 90], ["To", 120], ["Amount", 70], ["Date", 84]] as const).map(([name, width]) => (
          <div key={name} className={styles.sum}>
            {name}
            <Line width={width} />
          </div>
        ))}
        <div className={styles.fakes}>
          <b className={styles.fake}>Submit</b>
          <b className={cx(styles.fake, styles.ghost)}>Edit</b>
        </div>
      </Wire>
      <Wire step={3} title="The status">
        {([["Submitted", 150], ["In review", 126], ["Completed", 102]] as const).map(([name, width], index) => (
          <div key={name} className={styles.status}>
            <i className={cx(index === 0 && styles.done, index === 1 && styles.now)} />
            <div>
              <b>{name}</b>
              <Line width={width} />
            </div>
          </div>
        ))}
      </Wire>
    </ol>
  );
}

/* 07 Branch communication --------------------------------------------------- */

const BRANCH = `${WORK}/branch-communication-vision`;
const BA = { initials: "BA", name: "Branch associate" };
const HO = { initials: "HO", name: "Home office" };

const THREADS = [
  [
    { from: BA, text: "My scanner isn’t detected. Who do I ask?" },
    { from: HO, text: "Send it to us from the hub. We answer in about 30 minutes." },
  ],
  [{ from: HO, text: "A stock split affects some of your clients. I added 34 tasks to your list." }],
  [{ from: BA, text: "Found it in the hub. No call needed." }],
];

function Avatar({ person, pin }: { person: typeof BA; pin?: boolean }) {
  return (
    <span className={cx(data, styles.avatar, person === HO && styles.office, pin && styles.pin)} aria-hidden="true">
      {person.initials}
    </span>
  );
}

export function Threads() {
  return (
    <div className={styles.threads}>
      <img src={`${BRANCH}/drawing.webp`} alt="" width={941} height={560} />
      <ol>
        {THREADS.map((thread) => (
          <li key={thread[0]!.text}>
            <Avatar person={thread[0]!.from} pin />
            <div>
              {thread.map((comment) => (
                <div key={comment.text} className={styles.comment}>
                  <Avatar person={comment.from} />
                  <p>
                    <b>{comment.from.name}</b>
                    {comment.text}
                  </p>
                </div>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function BranchTiles() {
  return (
    <Bento>
      <Tile label="1. Find the answer alone" cols={5} rows={3} wide className={styles.panelTile}>
        <img src={`${BRANCH}/hub-panel.webp`} alt="The hub’s side panel: a search for inherited IRA rules, with a notice and two support topics under it" width={996} height={1168} loading="lazy" />
      </Tile>
      <Tile label="2. Ask from the same place" tone="tan" cols={7} rows={2} wide>
        <Say>The branch can see who has the request.</Say>
        <ol className={styles.request}>
          {([["Sent", "by the branch"], ["With the home office", "someone has it"], ["Answered", "in the same thread"]] as const).map(([state, note]) => (
            <li key={state}>
              <p className="text-subhead">{state}</p>
              <p className={data}>{note}</p>
            </li>
          ))}
        </ol>
      </Tile>
      <Tile label="Two personas" tone="ink" cols={7} wide>
        <ul className={styles.personas}>
          <li>
            <Avatar person={BA} pin />
            <div>
              <p className={styles.persona}>{BA.name}</p>
              <p>Works at a branch and needs help from the home office to do the job.</p>
            </div>
          </li>
          <li>
            <Avatar person={HO} pin />
            <div>
              <p className={styles.persona}>{HO.name}</p>
              <p>Answers the branches and tells them about news that affects their clients.</p>
            </div>
          </li>
        </ul>
      </Tile>
    </Bento>
  );
}

/* 08 Content hub ----------------------------------------------------------- */

const HUB = `${WORK}/internal-content-hub`;

const RESULTS: { name: string; count: number; mark: ReactNode }[] = [
  { name: "Documents", count: 42, mark: <><path d="M20 2h60v74H20z" fill="#dfc8ab" /><path d="M6 10h60v74H6z" fill="#fff" stroke="#1c1a17" strokeWidth="1.5" /><path d="M16 26h40M16 38h30M16 50h40M16 62h22" stroke="#1c1a17" strokeWidth="3" /></> },
  { name: "Projects", count: 59, mark: <><path d="M2 64h15v20H2zM23 40h15v44H23zM65 26h15v58H65z" fill="#1c1a17" /><path d="M44 4h15v80H44z" fill="#ea580c" /></> },
  { name: "Vendors", count: 13, mark: <><circle cx="21" cy="21" r="19" /><circle cx="63" cy="63" r="19" /><circle cx="63" cy="21" r="19" fill="#dfc8ab" /><circle cx="21" cy="63" r="19" fill="#dfc8ab" /></> },
  { name: "Themes", count: 1, mark: <><circle cx="42" cy="42" r="40" fill="#dfc8ab" /><circle cx="42" cy="42" r="26" fill="#f4f1ea" /><circle cx="42" cy="42" r="13" fill="#ea580c" /></> },
];

export function HubSearch() {
  return (
    <div className={styles.search}>
      <img src={`${HUB}/ceiling.webp`} alt="" className={styles.ceiling} width={807} height={456} />
      <ul>
        {RESULTS.map((result) => (
          <li key={result.name}>
            <p className={data}>{result.name}</p>
            <p className={styles.count}>{result.count}</p>
            <svg viewBox="0 0 84 86" aria-hidden="true">
              {result.mark}
            </svg>
          </li>
        ))}
      </ul>
      <div className={styles.home}>
        <img src={`${HUB}/home.webp`} alt="The hub’s home page: a large search bar over suggested searches, then the latest news and events" width={1134} height={854} />
        <span aria-hidden="true" />
      </div>
      <svg viewBox="0 0 1344 760" className={styles.lines} aria-hidden="true">
        {[134, 298, 462, 626].map((y) => (
          <path key={y} d={`M328 ${y}C438 ${y} 484 227 614 227`} />
        ))}
      </svg>
    </div>
  );
}

const STAGES = [["Ideation", 1], ["Incubation", 9], ["Rapid proofing", 80], ["Technical validation", 27]] as const;

function Reader({ label, tone, head, text, image, width }: { label: string; tone: "sand" | "tan"; head: string; text: string; image: string; width: number }) {
  return (
    <Tile label={label} tone={tone} cols={6} rows={2} className={styles.reader}>
      <img src={`${HUB}/${image}.webp`} alt="" width={width} height={409} loading="lazy" />
      <Say>{head}</Say>
      <p className={cx("text-body", styles.under)}>{text}</p>
    </Tile>
  );
}

export function HubTiles() {
  return (
    <>
      <Bento>
        <Reader label="Persona 1, the researcher" tone="sand" head="Needs to find a file." text="They want one search for every document and video the teams have made." image="man" width={530} />
        <Reader label="Persona 2, the executive" tone="tan" head="Needs to see the progress." text="They want to know what every team is working on." image="woman" width={409} />
      </Bento>
      <div className={styles.flow}>
        <section className={styles.sources}>
          <h3>Each team keeps its research</h3>
          <ul className={data}>
            {[1, 2, 3, 4].map((team) => (
              <li key={team}>
                <svg viewBox="0 0 84 80" aria-hidden="true">
                  <path d="M12 2h56l14 14v56H12z" />
                  <path d="M6 9v68h70" opacity=".55" />
                  <path d="M26 28h38M26 42h28M26 56h34" strokeWidth="2.5" />
                </svg>
                <p>
                  <b>Team {team}</b>
                  Own files, own storage
                </p>
              </li>
            ))}
          </ul>
        </section>
        <section className={styles.hub}>
          <h3>The hub finds it</h3>
          <div>
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className={styles.into} aria-hidden="true">
              {[12.5, 37.5, 62.5, 87.5].map((y) => (
                <path key={y} d={`M0 ${y}C60 ${y} 50 50 100 50`} />
              ))}
            </svg>
            <p>The hub</p>
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className={styles.out} aria-hidden="true">
              <path d="M0 50C55 50 45 22 100 22M0 50C55 50 45 78 100 78" />
            </svg>
          </div>
        </section>
        <section className={styles.readers}>
          <h3>Everyone else can use it</h3>
          <div>
            <div>
              <h4 className={data}>Other research teams</h4>
              <ul className="text-body">
                <li>Search documents, projects, themes and vendors</li>
                <li>Open a file or download it</li>
                <li>Follow a theme</li>
              </ul>
            </div>
            <div>
              <h4 className={data}>Executives</h4>
              <p className="text-body">See how far along the projects are</p>
              <dl className={cx(data, styles.stages)}>
                {STAGES.map(([stage, count]) => (
                  <div key={stage}>
                    <dt>{stage}</dt>
                    <dd>
                      <i style={{ width: `${count}%` }} />
                      <b>{count}</b>
                    </dd>
                  </div>
                ))}
              </dl>
              <p className={cx(data, styles.sample)}>Sample counts from the prototype</p>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

/* 09 UX research ----------------------------------------------------------- */

const STUDY = ["Heuristics", "Personas", "Usability test 1", "Two prototypes", "Usability test 2"];

export function Study() {
  return (
    <div className={styles.study}>
      <img src="/images/deck/parrot.webp" alt="Japanese print of a red parrot on a branch against black" width={1400} height={1018} />
      <ol className={data}>
        {STUDY.map((step) => (
          <li key={step}>
            <span>{step}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Each field of the sign-up, with how many of the five people had a problem in the first and the second test. */
const FIELDS: [string, number, number][] = [
  ["Country", 5, 0],
  ["Type of company", 5, 0],
  ["Credits", 5, 0],
  ["Business email", 3, 0],
  ["Terms", 5, 0],
  ["Account type", 1, 0],
  ["Business name", 1, 1],
  ["Payment method", 5, 1],
  ["Card details", 5, 0],
  ["Submit", 2, 0],
];

const FINDINGS = [
  { topic: "The landing page", found: "It seemed made for developers.", change: "The page now changes to fit the person’s industry and goal." },
  { topic: "Credits", found: "The free credit made people think the service was expensive.", change: "Applying for credits became a separate, optional step." },
  { topic: "The dropdowns", found: "The options felt arbitrary, and the choice didn’t change anything.", change: "We rewrote the choices and added a question about the person’s main goal." },
  { topic: "Verification", found: "People didn’t know why a free trial needed a credit card.", change: "We explained that the card is how the service checks their identity." },
];

export function TestResults() {
  return (
    <div className={styles.results}>
      <div className={styles.totals}>
        <p>
          <span className={cx("text-display", styles.total)}>37</span> problems in the first test
        </p>
        <p>
          <span className={cx("text-display", styles.total)}>2</span> in the second test, after the redesign
        </p>
      </div>
      <p className={cx(data, styles.legend)}>
        Each dot is one of the five people who took the test.{" "}
        <span className={styles.onWide}>The top rows are the first test, and the bottom row is the second.</span>
        <span className={styles.onPhone}>The five on the left are the first test, and the one on the right is the second.</span>
      </p>
      <ul className={cx(data, styles.fields)}>
        {FIELDS.map(([name, first, second]) => (
          <li key={name}>
            <span className={styles.name}>
              {name}
              <span className={styles.spoken}>
                : {first} of 5 had a problem in the first test, {second} in the second
              </span>
            </span>
            <span className={styles.dots} aria-hidden="true">
              {Array.from({ length: 5 }, (_, index) => (
                <i key={index} className={cx(index < first && styles.hit)} />
              ))}
            </span>
            <i className={cx(styles.second, second > 0 && styles.hit)} aria-hidden="true" />
          </li>
        ))}
      </ul>
      <div className={styles.findings}>
        {FINDINGS.map((item) => (
          <section key={item.topic}>
            <h3 className={data}>{item.topic}</h3>
            <p>{item.found}</p>
            <p className="text-body">{item.change}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
