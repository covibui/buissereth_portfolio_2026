import Figure from "@/components/Figure";
import type { CorporateCaseData } from ".";
import { AssetTiles, BranchTiles, HubSearch, HubTiles, Routes, SecurityTiles, Study, TestResults, Threads, TryOnTiles, Wireframes } from "./Exhibits";
import Shades from "./Shades";
import { Screens } from "./Tiles";
import styles from "./CorporateCase.module.css";

/* The copy of cases 04 to 09, from the Figma page "Case studies". Real screens are
   flattened exports with the client's name covered. Never add an uncovered one. */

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

const WORK = "/images/work";
const YEARS = "2021 to 2023";
const EPAM = `EPAM, ${YEARS}`;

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
        <div className={styles.wide} role="region" aria-label="The dashboard, scrolls sideways on a phone" tabIndex={0}>
          <Crop
            file="insights-filters.webp"
            size={[1364, 1651]}
            from={[213, 812]}
            width={1035}
            ratio={0.64}
            alt="The dashboard: a seven-day average resolution time, its threshold slider, a project heatmap with one red tile, and the trend chart"
          />
        </div>
      ),
    },
    problem: [
      "New applications shipped faster than anyone could evaluate them. The team needed to know: what is the most dangerous thing right now?",
      "So reviews were scheduled by instinct and by rotation. The team could spend two careful weeks on something low-stakes while an exposed application sat unassessed.",
    ],
    approach: [
      { claim: "Read from the tools they already run", text: "The dashboard pulls from static code scans, penetration testing, open-source governance, build data and training records. Nobody has to keep it up to date by hand." },
      { claim: "Say when a review is needed", text: "It moves at-risk applications to the front of the line. It also tells the team when a healthy one can wait." },
      { claim: "Use one frame for every signal", text: "Resolution time, training hours and open issues all use the same layout. Learn to read one and you can read the rest." },
    ],
    bento: <SecurityTiles />,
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
      { choice: "The threshold belongs to the user", why: "Green, amber and red sit on a slider the organization sets. The tool establishes the acceptable ranges and the team sticks to that foundation." },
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
      "It was a proof of concept and wasn’t deployed while I was on the project, so there are no adoption figures to report.",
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
      { name: "Year", value: YEARS },
    ],
    lead: {
      caption: "Six skin tones and a before option. A painting stands in for the model here. The real screens are further down.",
      body: <Shades src={`${WORK}/virtual-tryon-component-library/portrait.webp`} />,
    },
    problem: [
      "Makeup is different for everybody, and color shows up differently on everybody. A swatch on a product page shows the shade. It doesn’t show the shade on you.",
      "The shopper has to guess, and the only way to check is to buy it first.",
    ],
    approach: [
      { claim: "Start from comparison", text: "Choosing a color means looking at several of them next to each other, so the whole design is built around that." },
      { claim: "Keep the face still", text: "Four shades sit on the same face at once. The only thing that changes is the color." },
      { claim: "Build one library", text: "The screens come from one component library that covers mobile and desktop." },
    ],
    bento: <TryOnTiles />,
    decisions: [
      { choice: "A bare-face option comes first", why: "It gives every shade something to be compared against." },
      { choice: "Try-on sits beside add to bag", why: "A shopper can compare for as long as they want. Nothing about the try-on requires a purchase." },
      { choice: "Six tones in the model picker", why: "Color shows up differently on everybody, so one model can’t stand in for every shopper." },
    ],
    closing: (
      <Screens
        caption="The mobile try-on, the model picker and the shade finder. The client’s name and product names are removed."
        screens={[
          { src: `${WORK}/virtual-tryon-component-library/mobile-try-on.webp`, alt: "Three phones: an empty grid of four faces waiting for a shade, one face with lips, eyes and face tabs, and the same face in four shades", width: 1344, height: 780, full: true },
          { src: `${WORK}/virtual-tryon-component-library/choose-a-model.webp`, alt: "A product page with the model picker open: six models with different skin tones beside the shade list", width: 1320, height: 854, phone: 760 },
          { src: `${WORK}/virtual-tryon-component-library/find-your-shade.webp`, alt: "The shade finder: a wall of portraits beside three tips for matching a foundation", width: 1320, height: 854, phone: 760 },
        ]}
      />
    ),
    outcome: [
      "This was a proof of concept for one brand. It didn’t ship, so there are no sales or usage numbers to report.",
      "It shows how a shopper could compare shades on a face like theirs before paying for one.",
    ],
    next: { title: "Asset movement", href: "/work/asset-movement-delivery" },
  },

  "asset-movement-delivery": {
    number: "06",
    meta: `Financial services, UX/UI, wireframing / ${EPAM}`,
    title: ["How assets", "really move"],
    intro: "I worked on the overhaul of an internal system that financial advisors use to move assets.",
    facts: [
      { name: "Role", value: "Experience Designer" },
      { name: "Client", value: "A financial services company" },
      { name: "Users", value: "Financial advisors" },
      { name: "Year", value: YEARS },
    ],
    lead: { caption: "The same journey before and after feedback. Drawn over a Hokusai print.", body: <Routes /> },
    problem: [
      "I joined for nine months, in the delivery phase, when the main design was already set. My job was to design everything for one type of asset transfer, including the small changes, the special use cases and every screen in that experience.",
    ],
    approach: [
      { claim: "Work in sprints", text: "I talked with the project managers and designers in regular sprints." },
      { claim: "Draw each change", text: "I wireframed the change, collected feedback and revised it." },
      { claim: "Finish every screen", text: "I designed the special use cases and the remaining screens for the transfer." },
    ],
    bento: <AssetTiles />,
    decisions: [
      { choice: "Use wireframes as the shared reference", why: "Everyone gave feedback on the same wires." },
      { choice: "Get feedback early", why: "The project managers have a specific idea we must illustrate." },
      { choice: "Design the special use cases", why: "Some transfers don’t follow the usual steps, so they needed their own screens." },
    ],
    closing: (
      <Figure caption="An example of the wireframes, drawn for this page. It isn’t the client’s system.">
        <Wireframes />
      </Figure>
    ),
    outcome: ["I was a contractor working inside the client’s environment, so I no longer have access to the screens."],
    learned: [
      "The delivery phase was tedious at times, but it gave me a much better understanding of what it takes to bring a project to completion. I learned how much coordination, documentation, and follow-through goes into getting the work out of design and into practice.",
    ],
    next: { title: "Branch communication", href: "/work/branch-communication-vision" },
  },

  "branch-communication-vision": {
    number: "07",
    meta: `Financial services, product vision / ${EPAM}`,
    title: ["A support hub", "for branch associates"],
    intro: "Three scenarios for how branch associates and the home office reach each other, so getting help no longer depends on who picks up.",
    facts: [
      { name: "Role", value: "Experience Designer" },
      { name: "Scope", value: "Product vision" },
      { name: "Client", value: "A financial services institution" },
      { name: "Year", value: YEARS },
    ],
    lead: { caption: "The three scenarios as comment threads. Messages are written for this figure.", body: <Threads /> },
    problem: [
      "Getting help from the home office depended on who picked up. Leadership wanted to modernize how the branches and the home office talk, but modernization was a large leap.",
    ],
    approach: [
      { claim: "Find the answer alone", text: "An associate has a scanning problem and finds the fix in the hub." },
      { claim: "Ask from the same place", text: "A harder question goes to the home office from the hub, and the associate can see where it is." },
      { claim: "Tell every branch at once", text: "A stock split affects some clients. One notice reaches every branch with its tasks attached." },
    ],
    bento: <BranchTiles />,
    decisions: [
      { choice: "Start from a specific problem", why: "Each scenario solves a specific problem, such as a scanner that isn’t detected." },
      { choice: "Cover three sizes of problem", why: "An associate can fix the first one alone, the second needs the home office, and the third affects every branch." },
      { choice: "Attach the tasks to the notice", why: "A branch that reads the notice already knows what to do next." },
    ],
    closing: (
      <Screens
        caption="The stock split notice with its 34 tasks, the options for asking the home office, and the hub beside a client’s account. The client’s name is removed."
        screens={[
          { src: `${WORK}/branch-communication-vision/stock-split-notice.webp`, alt: "A branch inbox with a stock split notice open and a button that adds its 34 tasks", width: 1872, height: 1158, full: true, phone: 1000 },
          { src: `${WORK}/branch-communication-vision/help-options.webp`, alt: "Help options: request a callback, send a message, or call, each with an estimated wait", width: 1224, height: 978, phone: 860 },
          { src: `${WORK}/branch-communication-vision/solution-hub.webp`, alt: "A client’s account page with the hub open beside it, showing payout options for an inherited IRA", width: 1224, height: 978, phone: 860 },
        ]}
      />
    ),
    outcome: ["A product vision for one hub that carries questions up to the home office and notices down to the branches."],
    learned: [
      "I had great mentorship on this project, with the trust and freedom to take the lead on meaningful design decisions. I grew more confident in my ability to work through problems independently, evaluate solutions, and take ownership of the finer details. Having such a substantial role in shaping the design made this a project I was particularly proud of.",
    ],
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
      { name: "Year", value: YEARS },
    ],
    lead: {
      caption: "One search brings back four kinds of results. The counts are samples from the prototype, and the client’s name is removed.",
      body: <HubSearch />,
    },
    problem: [
      "Independent research teams kept their work in different places, so other teams couldn’t find it.",
      "The answer was a solution where research teams own their research and keep it. Other teams and executives can open it without running into issues with access, storage or other technical problems.",
    ],
    approach: [
      { claim: "Leave the files where they are", text: "The hub reads from the sources each team already uses." },
      { claim: "Search across every team", text: "Documents, projects, themes and vendors all come back from the same field." },
      { claim: "Give two readers two views", text: "Leaders get the overview. Researchers can open the documents behind it." },
    ],
    bento: <HubTiles />,
    decisions: [
      { choice: "Connect the sources and leave them in place", why: "Research teams do not have to migrate before the hub is useful." },
      { choice: "One search for every file type", why: "Documents and videos come back together, wherever they’re stored." },
      { choice: "Separate the overview from the results", why: "The two readers want almost opposite things: one file, or the shape of everything." },
    ],
    closing: (
      <Screens
        caption="The home page and the search results. The client’s name is removed."
        screens={[
          { src: `${WORK}/internal-content-hub/home-page.webp`, alt: "The full home page: search, news and events, a followed theme with its conversation, and trending themes", width: 762, height: 1098, share: 491, phone: 680 },
          { src: `${WORK}/internal-content-hub/search-results.webp`, alt: "Results for customer service, grouped into documents, vendors and themes, with filters on the left", width: 1462, height: 1416, share: 731, phone: 900 },
        ]}
      />
    ),
    outcome: ["I designed the screens and built the final prototype in Axure."],
    learned: [
      "I volunteered to manage the prototype, though I had never used Axure, and I learned it within a week. Since the design kept changing, I had to adapt the prototype each time. Afterward, I made a decision tree to help the team choose the right prototyping tool for a project.",
    ],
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
      { name: "Year", value: YEARS },
    ],
    lead: { caption: "The order of the study, from a review of the page to the second round of testing.", body: <Study /> },
    problem: [
      "We wanted to win UX work with this client, so we wanted to impress them. We chose an experience where the “front door” was turning away some potential users.",
      "That front door was the landing page and the sign-up. They were written for developers, and not everyone who needs the service is one.",
    ],
    approach: [
      { claim: "Check it against the heuristics", text: "We reviewed the landing page and sign-up against Nielsen’s ten principles." },
      { claim: "Check the personas with people", text: "We talked to professionals with different titles and backgrounds to see if the personas were accurate." },
      { claim: "Test it, fix it, test it again", text: "Small business owners tested the sign-up. We built two prototypes from that and tested them with the same people." },
    ],
    bento: <TestResults />,
    decisions: [
      { choice: "Study the front door first", why: "A new user who trips on the sign-up never sees the service behind it." },
      { choice: "Use three methods", why: "When the review, the interviews and the tests point to the same problem, it’s a finding." },
      { choice: "Make two prototypes", why: "A small business owner and a large company needed different ways in." },
    ],
    closing: (
      <Screens
        caption="The sign-up question that customizes the page, the landing page layout, and the notes from both tests. The client’s name is removed, and the landing page is blurred for the same reason."
        screens={[
          { src: `${WORK}/ux-showcase/sign-up.webp`, alt: "Step three of the sign-up asks for the person’s main goal and opens a list of industries", width: 1224, height: 956, focus: [0.27, 0.46] },
          { src: `${WORK}/ux-showcase/landing-blurred.webp`, alt: "The landing page layout, blurred", width: 612, height: 478 },
          { src: `${WORK}/ux-showcase/first-test.webp`, alt: "Notes from the first test: five people, ten fields, and a problem marked in most of them", width: 1872, height: 743, full: true, phone: 1680 },
          { src: `${WORK}/ux-showcase/second-test.webp`, alt: "Notes from the second test: the same five people, with almost every field marked as working", width: 1872, height: 653, full: true, phone: 1680 },
        ]}
      />
    ),
    outcome: [
      "Two prototypes, one for a small business owner and one for a large company. The same people came back for the second round. Their feedback was positive, and they pointed out what could still be better.",
    ],
    learned: [
      "This was a research-heavy project. The heuristic review gave us a list of issues, but the usability tests explained them. For example, people stopped at verification because nobody had told them why a free trial needed a credit card. Since the same people came back for the second test, we could compare their reactions at each step.",
    ],
    next: { title: "The cookbook", href: "/personal/del-buico-cookbook" },
  },
};
