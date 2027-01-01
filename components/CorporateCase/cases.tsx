import HubScreen from "@/app/_components/HubScreen";
import CaseDiagram, { diagramCaption } from "@/components/CaseDiagram";
import Figure from "@/components/Figure";
import type { CorporateCaseData } from ".";
import styles from "./CorporateCase.module.css";

/* The copy of cases 04 to 09, from the Figma page "Case studies". Client names
   and client screens stay out. Screens that can't be published are described or
   drawn again, and the captions say so. */

const SECURITY = "/images/work/security-assessment-tool";

/** Shows one region of a screenshot. All values are in the picture's own pixels; `ratio` is height over width. */
function Crop({ file, size, from, width, ratio, alt }: { file: string; size: [number, number]; from: [number, number]; width: number; ratio: number; alt: string }) {
  return (
    <div className={styles.crop} style={{ aspectRatio: `1 / ${ratio}` }}>
      <img
        src={`${SECURITY}/${file}`}
        alt={alt}
        loading="lazy"
        decoding="async"
        style={{
          width: `${(size[0] / width) * 100}%`,
          left: `${(-from[0] / width) * 100}%`,
          top: `${(-from[1] / (width * ratio)) * 100}%`,
        }}
      />
    </div>
  );
}

const THREADS = [
  { from: "Branch associate", initials: "BA", text: "My scanner isn’t detected. Who do I ask?" },
  { from: "Home office", initials: "HO", text: "Send it to us from the hub. We answer in about 30 minutes." },
  { from: "Home office", initials: "HO", text: "A stock split affects some of your clients. I added 34 tasks to your list." },
  { from: "Branch associate", initials: "BA", text: "Found it in the hub. No call needed." },
];

const EPAM = "EPAM, 2021 to 2023";

export const CORPORATE_CASES: Record<string, CorporateCaseData> = {
  "security-assessment-tool": {
    number: "04",
    meta: "Product design, UX/UI, data visualization / EPAM, 2022",
    title: ["A sprawling security audit,", "rebuilt into a tool a team", "could actually run"],
    intro: "A self-serve risk dashboard that told a growing security team which application to assess next, and why.",
    facts: [
      { name: "Role", value: "Experience Designer" },
      { name: "Scope", value: "Vision, proof of concept" },
      { name: "Team", value: "1 designer, 1 engineer" },
      { name: "Client", value: "Enterprise infosec" },
    ],
    lead: {
      caption: "Seven days to resolve an issue, the limit the team set, and the one red project that needs attention.",
      body: (
        <Crop
          file="insights-filters.webp"
          size={[1364, 1651]}
          from={[213, 812]}
          width={1035}
          ratio={0.64}
          alt="The dashboard: a seven-day average resolution time, its threshold slider, a project heatmap with one red tile, and the trend chart"
        />
      ),
    },
    problem: [
      "New applications shipped faster than anyone could evaluate them. The team had no reliable way to answer the question that matters each morning: of everything we own, what is the most dangerous thing right now?",
      "So reviews were scheduled by instinct and by rotation. The team could spend two careful weeks on something low-stakes while an exposed application sat unassessed.",
    ],
    approach: [
      { claim: "Read from the tools they already run", text: "The dashboard pulls from static code scans, penetration testing, open-source governance, build data and training records. Nobody has to keep it up to date by hand." },
      { claim: "Say when a review is needed", text: "It moves at-risk applications to the front of the line. It also tells the team when a healthy one can wait." },
      { claim: "Use one frame for every signal", text: "Resolution time, training hours and open issues all use the same layout. Learn to read one and you can read the rest." },
    ],
    detail: (
      <div className={styles.lenses}>
        <Figure caption="Issue resolution time. Amber, seven days.">
          <Crop file="insights-filters.webp" size={[1364, 1651]} from={[225, 825]} width={500} ratio={1.29} alt="Seven days, in amber, over a slider from green to red and a sixteen-tile heatmap" />
        </Figure>
        <Figure caption="Training hours. The scale flips, because fewer hours is the failure.">
          <Crop file="heatmap-training.webp" size={[1364, 1439]} from={[225, 612]} width={500} ratio={1.29} alt="Twelve and a half hours per developer, in red. The slider runs from red to green" />
        </Figure>
        <Figure caption="Open issues. Green overall, with one red project.">
          <Crop file="heatmap-issues.webp" size={[1377, 1441]} from={[225, 633]} width={500} ratio={1.29} alt="Three issues, in green, over a heatmap with one red tile" />
        </Figure>
      </div>
    ),
    decisions: [
      { choice: "The threshold belongs to the user", why: "Green, amber and red sit on a slider the organization sets. The tool makes the team say what bad means, then holds them to it." },
      { choice: "No number appears without a reference", why: "Each trend shows actual, average and recommended. A score of 8.1 means little alone. Next to a recommended 9.5, it’s an argument." },
      { choice: "The heatmap answers the morning question", why: "Sixteen project tiles, one of them red. You find the problem before you read a word." },
    ],
    closing: (
      <Figure caption="Eight signals in one strip. Each one opens the full view above.">
        <div className={styles.strip} role="region" aria-label="The overview strip, scroll sideways on a phone" tabIndex={0}>
          <img
            src={`${SECURITY}/overview-strip.webp`}
            alt="The overview: security score, critical issues, time to close a defect, recurring issues, missing scans, missing updates and training hours side by side"
            width={1882}
            height={470}
            loading="lazy"
          />
        </div>
      </Figure>
    ),
    outcome: [
      "We delivered a working prototype that lets a security team see its own exposure and point its time at what the data flags.",
      "It was a proof of concept and wasn’t deployed while I was there, so there are no adoption figures to report.",
    ],
    learned: [
      "I’d revisit the default thresholds. A slider only helps if the team has some basis for where to put it, and I treated that as a settings problem.",
      "The tool says which application is on fire. It doesn’t say whose it is. I’d close that gap next.",
    ],
    next: { title: "Virtual try-on", href: "/work/virtual-tryon-component-library" },
  },

  "virtual-tryon-component-library": {
    number: "05",
    meta: `Design systems, UX/UI, mobile design / ${EPAM}`,
    title: ["See the shade", "on your own face", "before you buy it"],
    intro: "A virtual try-on proof of concept for one cosmetics brand, so a shopper can compare shades on their own skin tone before committing to one.",
    facts: [
      { name: "Role", value: "Experience Designer" },
      { name: "Scope", value: "Proof of concept" },
      { name: "Client", value: "A global cosmetics company" },
      { name: "Platforms", value: "Mobile and desktop" },
    ],
    lead: { caption: diagramCaption("virtual-tryon-component-library") ?? "", body: <CaseDiagram slug="virtual-tryon-component-library" /> },
    problem: [
      "Makeup is different for everybody, and color shows up differently on everybody. A swatch on a product page shows the shade. It doesn’t show the shade on you.",
      "The shopper has to guess, and the only way to check is to buy it first.",
    ],
    approach: [
      { claim: "Start from comparison", text: "Choosing a color means looking at several of them next to each other, so the whole design is built around that." },
      { claim: "Keep the face still", text: "Four shades sit on the same face at once. The only thing that changes is the color." },
      { claim: "Build one library", text: "The screens come from one component library that covers mobile and desktop." },
    ],
    decisions: [
      { choice: "A bare-face option comes first", why: "It gives every shade something to be compared against." },
      { choice: "Try-on sits beside add to bag", why: "A shopper can compare for as long as they want. Nothing about the try-on requires a purchase." },
      { choice: "Six tones in the model picker", why: "Color shows up differently on everybody, so one model can’t stand in for every shopper." },
    ],
    outcome: [
      "This was a proof of concept for one brand. It didn’t ship, so there are no sales or usage numbers to report.",
      "It shows how a shopper could compare shades on a face like theirs before paying for one.",
    ],
    next: { title: "Asset movement", href: "/work/asset-movement-delivery" },
  },

  "asset-movement-delivery": {
    number: "06",
    meta: `Logistics, service design / ${EPAM}`,
    title: ["Mapping how assets really move,", "then designing the delivery", "around it"],
    intro: "The written delivery process and the one drivers and dispatch used no longer matched. I mapped how assets really moved, then redesigned the delivery around that.",
    facts: [
      { name: "Role", value: "Experience Designer" },
      { name: "Scope", value: "Process mapping, delivery flow" },
      { name: "Client", value: "A logistics organization" },
      { name: "Users", value: "Drivers and dispatchers" },
    ],
    lead: { caption: diagramCaption("asset-movement-delivery") ?? "", body: <CaseDiagram slug="asset-movement-delivery" /> },
    problem: [
      "The official process no longer matched what happened on the ground. Dispatchers and drivers had built their own workarounds to keep things moving, and the software wasn’t designed around any of them.",
    ],
    approach: [
      { claim: "Map what people do", text: "I drew the flow as it was practiced, next to the documented one." },
      { claim: "Trace each workaround", text: "Every workaround pointed back to a constraint that caused it. Those constraints became the brief." },
      { claim: "Design the delivery around it", text: "The tool was designed to match the job people were already doing." },
    ],
    decisions: [
      { choice: "Start from the practiced flow", why: "The documented process no longer described the job." },
      { choice: "Look for the constraint", why: "A workaround is a symptom. What caused it is the thing to design for." },
      { choice: "Share wireframes with everyone", why: "Designers, product managers and developers looked at the same drawings, so the intent reached the build." },
    ],
    outcome: ["The delivery experience now starts from how the work happens, which closes the gap between the documented process and the practiced one."],
    next: { title: "Branch communication", href: "/work/branch-communication-vision" },
  },

  "branch-communication-vision": {
    number: "07",
    meta: `Financial services, product vision / ${EPAM}`,
    title: ["How a branch", "gets an answer from", "the home office"],
    intro: "Three scenarios for how branch associates and the home office reach each other, so getting help no longer depends on who picks up.",
    facts: [
      { name: "Role", value: "Experience Designer" },
      { name: "Scope", value: "Product vision" },
      { name: "Client", value: "A financial services institution" },
      { name: "Users", value: "Branch associates and the home office" },
    ],
    lead: {
      caption: "The three scenarios as messages. They are written for this figure.",
      body: (
        <div className={styles.threads}>
          <img src="/images/deck/branch.webp" alt="" />
          <ol>
            {THREADS.map((message) => (
              <li key={message.text}>
                <span className="text-data" aria-hidden="true">
                  {message.initials}
                </span>
                <div>
                  <p className="text-data">{message.from}</p>
                  <p className="text-body">{message.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      ),
    },
    problem: [
      "Getting help from the home office depended on who picked up. Leadership wanted to modernize how the branches and the home office talk, but everyone pictured that differently.",
    ],
    approach: [
      { claim: "Find the answer alone", text: "An associate has a scanning problem and finds the fix in the hub." },
      { claim: "Ask from the same place", text: "A harder question goes to the home office from the hub, and the associate can see where it is." },
      { claim: "Tell every branch at once", text: "A stock split affects some clients. One notice reaches every branch with its tasks attached." },
    ],
    decisions: [
      { choice: "Show scenes instead of a strategy deck", why: "A picture of an ordinary day gives people something specific to argue with." },
      { choice: "Cover three sizes of problem", why: "One person, one question to the home office, and the whole network. If one hub handles all three, it can be built." },
      { choice: "Attach the tasks to the notice", why: "A branch that reads the notice already knows what to do next." },
    ],
    outcome: ["A product vision for one hub that carries questions up to the home office and notices down to the branches."],
    next: { title: "Content hub", href: "/work/internal-content-hub" },
  },

  "internal-content-hub": {
    number: "08",
    meta: `Content strategy, UX/UI / ${EPAM}`,
    title: ["One search across", "every research team"],
    intro: "One search over the work of independent research teams, with an overview for leaders and the source documents behind it for researchers.",
    facts: [
      { name: "Role", value: "Experience Designer" },
      { name: "Scope", value: "Screens and final prototype" },
      { name: "Client", value: "An enterprise organization" },
      { name: "Users", value: "Research teams and their leaders" },
    ],
    lead: {
      caption: "The hub, redrawn. Press Overview for what a leader sees and Search for what a researcher sees.",
      body: (
        <div className={styles.hub}>
          <HubScreen />
        </div>
      ),
    },
    problem: [
      "Independent research teams kept their work in different places, so other teams couldn’t find it.",
      "The easy answer was to move everything into one new place. People don’t give up their tools because a memo asked them to.",
    ],
    approach: [
      { claim: "Leave the files where they are", text: "The hub reads from the sources each team already uses." },
      { claim: "Put one search on top", text: "Documents, projects, themes and vendors all come back from the same field." },
      { claim: "Give two readers two views", text: "Leaders get the overview. Researchers can open the documents behind it." },
    ],
    decisions: [
      { choice: "Connect the sources and leave them in place", why: "Nobody has to migrate before the hub is useful." },
      { choice: "One search for every file type", why: "Documents and videos come back together, wherever they’re stored." },
      { choice: "Separate the overview from the results", why: "The two readers want almost opposite things: one file, or the shape of everything." },
    ],
    outcome: ["I designed the screens and built the final prototype."],
    next: { title: "UX research", href: "/work/ux-showcase" },
  },

  "ux-showcase": {
    number: "09",
    meta: `UX research, usability testing, UX strategy / ${EPAM}`,
    title: ["Testing a cloud service", "on people who don’t", "write code"],
    intro: "A heuristic review, interviews and two rounds of testing on the landing page and sign-up of a cloud data service.",
    facts: [
      { name: "Role", value: "Experience Designer" },
      { name: "Scope", value: "Landing page and sign-up" },
      { name: "Team", value: "A small EPAM team" },
      { name: "Client", value: "A major cloud-data platform" },
    ],
    lead: { caption: diagramCaption("ux-showcase") ?? "", body: <CaseDiagram slug="ux-showcase" /> },
    problem: [
      "A cloud data service had a landing page and a sign-up that people who don’t write code also had to get through.",
      "The page spoke the language of the developers who built it.",
    ],
    approach: [
      { claim: "Check it against the heuristics", text: "We reviewed the landing page and sign-up against Nielsen’s ten principles." },
      { claim: "Interview people and write personas", text: "We talked to people with different titles and backgrounds. Two personas came out of it." },
      { claim: "Test it, fix it, test it again", text: "Two rounds of usability testing, with a prototype for each persona at the end." },
    ],
    decisions: [
      { choice: "Study the front door first", why: "A new user who trips on the sign-up never sees the service behind it." },
      { choice: "Use three methods", why: "When the review, the interviews and the tests point to the same problem, it’s a finding." },
      { choice: "Make two prototypes", why: "A small business owner and a large company needed different ways in." },
    ],
    outcome: ["Two personas, and a prototype for each."],
    next: { title: "VMC Aesthetics", href: "/work/vmc-aesthetics" },
  },
};
