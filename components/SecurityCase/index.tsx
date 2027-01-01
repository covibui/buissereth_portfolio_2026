import ArrowLink from "@/components/ArrowLink";
import CaseNav from "@/components/CaseNav";
import Figure from "@/components/Figure";
import PullQuote from "@/components/PullQuote";
import styles from "./SecurityCase.module.css";

/* Hand-built page for the Security Assessment Tool, first drawn as
   Work-CaseSecurity v3 (Claude Design) and since moved onto DESIGN.md.
   The generic /work/[slug] template renders every other case; the Security
   Assessment Tool gets this hand-built editorial layout instead. All copy is
   baked in from the design — this case is a fixed narrative, not content-driven.

   Screenshots live in /public/images/work/security-assessment-tool/. */

const IMG_DIR = "/images/work/security-assessment-tool";
const insights = `${IMG_DIR}/insights-filters.webp`;
const heatmapTraining = `${IMG_DIR}/heatmap-training.webp`;
const heatmapIssues = `${IMG_DIR}/heatmap-issues.webp`;

/** Frame an exact pixel region of a source screenshot into a box of the given
   aspect ratio (height / width). */
function crop(imgW: number, imgH: number, x0: number, y0: number, regionW: number, ratio: number) {
  const fw = regionW / imgW;
  const r = imgW / imgH;
  return {
    width: `${(100 / fw).toFixed(2)}%`,
    left: `${((-(x0 / imgW) / fw) * 100).toFixed(2)}%`,
    top: `${((-(y0 / imgH) / (fw * r * ratio)) * 100).toFixed(2)}%`,
  };
}

interface CropProps {
  src: string;
  alt: string;
  /** Height over width of the visible region. */
  ratio: number;
  region: { width: string; left: string; top: string };
}

function Crop({ src, alt, ratio, region }: CropProps) {
  return (
    <div className={styles.cropBox} style={{ aspectRatio: `1 / ${ratio}` }}>
      <img src={src} alt={alt} loading="lazy" decoding="async" className={styles.cropImg} style={region} />
    </div>
  );
}

const meta = [
  { label: "Role", value: "Experience Designer" },
  { label: "Scope", value: "Vision / proof-of-concept" },
  { label: "Team", value: "1 designer & 1 engineer" },
  { label: "Client", value: "Enterprise infosec (NDA)" },
  { label: "Year", value: "2022" },
];

/* The same region of each view: the metric, its threshold and the heatmap. */
const lenses = [
  {
    lens: "Issue resolution time",
    src: insights,
    alt: "Seven days, in amber, above a threshold slider running green to red and a sixteen-tile project heatmap.",
    region: crop(1364, 1651, 225, 825, 500, 1.3),
  },
  {
    lens: "Security training hours",
    src: heatmapTraining,
    alt: "Twelve and a half hours per developer, in red. The slider now runs red to green.",
    region: crop(1364, 1439, 225, 612, 500, 1.3),
  },
  {
    lens: "Open issues",
    src: heatmapIssues,
    alt: "Three issues, in green, above a heatmap with one red project tile.",
    region: crop(1377, 1441, 225, 633, 500, 1.3),
  },
];

const moments = [
  {
    title: "The threshold belongs to the user.",
    body: "Green, amber and red aren't hardcoded judgments — they're a slider the organization sets and is then held to. And when the metric inverts, so does the scale: on training hours, red sits on the left, because fewer hours is the failure state. The tool never assumes it knows what “bad” means for a given signal; it makes the org say so out loud and then holds the line.",
    src: insights,
    alt: "Crop: the threshold slider, green to red, with handles at 7 and 9.5.",
    ratio: 0.625,
    region: crop(1364, 1651, 225, 985, 500, 0.625),
  },
  {
    title: "No number appears without its reference.",
    body: "Every trend shows three plots — actual, average, recommended. A score of 8.1 means nothing alone; 8.1 against a recommended 9.5 is an argument. This is what makes a green tile something you can defend in a room rather than something you felt.",
    src: insights,
    alt: "Crop: the trend chart with its actual, average and recommended legend.",
    ratio: 1,
    region: crop(1364, 1651, 722, 845, 510, 1),
  },
  {
    title: "The heatmap answers the actual morning question.",
    body: "Sixteen project tiles, one of them red. No reading, no sorting, no interpreting — the eye lands on ASD-CDE before the brain finishes the sentence. Everything above it in the interface exists to make that one tile trustworthy.",
    src: heatmapIssues,
    alt: "Crop: the project heatmap, one tile red.",
    ratio: 0.625,
    region: crop(1377, 1441, 225, 930, 500, 0.625),
  },
];

const cadence = Array.from({ length: 12 }, (_, i) => i);

const exposureValues = [14, 9, 26, 11, 52, 18, 7, 31, 88, 12, 22, 6];
const exposure = exposureValues.map((v, i) => ({
  height: `${Math.round(16 + v * 1.4)}px`,
  color: i === 8 ? "var(--accent)" : "var(--paper-40)",
}));

const chips = [
  { value: "None", label: "Data entry required" },
  { value: "8", label: "Signals unified" },
  { value: "Evidence-led", label: "Assessment cadence" },
];

export default function SecurityCase() {
  return (
    <div className={styles.page}>
      {/* 1 · Cover */}
      <header className={styles.cover}>
        <ArrowLink href="/#work" direction="back" className={styles.back}>
          The archive
        </ArrowLink>
        <p className={`text-data ${styles.quiet}`}>Case 04 / Security Assessment Tool / EPAM 2021&ndash;2023</p>
        <h1 className={`text-display text-hero ${styles.coverTitle}`}>
          Making risk impossible to <em>miss.</em>
        </h1>
        <p className={`text-body ${styles.coverLede}`}>
          A self-serve risk dashboard that told a growing security team which application to assess
          next — and, just as importantly, why.
        </p>
      </header>

      <section className={styles.wrap}>
        <Figure caption="One project in sixteen is red. That is the one to assess next.">
          <Crop
            src={insights}
            ratio={0.64}
            region={crop(1364, 1651, 213, 812, 1035, 0.64)}
            alt="The Security Assessment Tool: a seven-day average resolution time, its threshold slider, a project heatmap with one red tile, and the trend chart."
          />
        </Figure>
      </section>

      {/* 2 · Meta strip */}
      <section className={styles.wrap}>
        <div className={styles.metaGrid}>
          {meta.map((m) => (
            <div key={m.label}>
              <p className={`text-label ${styles.quiet}`}>{m.label}</p>
              <p className="text-body">{m.value}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3 · The situation */}
      <section className={styles.rail}>
        <div className={styles.railLabel}>
          <p className={`text-label ${styles.quiet}`}>The situation</p>
          <h2 className="text-lead">
            A security team doing good work — and quietly losing anyway.
          </h2>
        </div>
        <div className={styles.copy}>
          <p className="text-body">
            Not because they were slow or careless, but because the thing they were guarding kept
            multiplying. New applications shipped faster than anyone could evaluate them, and the team
            had no reliable way to answer the only question that actually matters on any given morning:{" "}
            <em>of everything we own, what is the most dangerous thing right now?</em>
          </p>
          <p className="text-body">
            So assessments got scheduled the way important work gets scheduled when nobody can see the
            whole board — by instinct, by rotation, by whoever shouted loudest last. The team could
            spend two careful weeks reviewing something low-stakes while a genuinely exposed
            application sat in a blind spot, unassessed and unbothered.
          </p>
          <p className="text-body">
            The risk was always there. What was missing wasn’t effort. It was{" "}
            <em>sight</em>.
          </p>
        </div>
      </section>

      <section className={styles.wrap}>
        <div className={styles.compareGrid}>
          <div className={styles.comparePanel}>
            <p className="text-label">How the work was scheduled</p>
            <p className="text-lead">The calendar</p>
            <p className="text-body">Assessments every N weeks, by rotation.</p>
            <div className={styles.barsRow}>
              {cadence.map((i) => (
                <span key={i} className={styles.cadenceBar} />
              ))}
            </div>
            <p className="text-data">Even intervals · every project, same beat</p>
          </div>
          <div className={`${styles.comparePanel} ${styles.comparePanelDark}`}>
            <p className="text-label">How risk actually arrived</p>
            <p className="text-lead">The threat</p>
            <p className="text-body">
              Exposure that doesn’t care what week it is.
            </p>
            <div className={styles.barsRow}>
              {exposure.map((b, i) => (
                <span key={i} className={styles.exposureBar} style={{ height: b.height, background: b.color }} />
              ))}
            </div>
            <p className="text-data">
              No interval at all · one of them is already on fire
            </p>
          </div>
        </div>
      </section>

      {/* 4 · The reframe */}
      <section className={styles.wrap}>
        <PullQuote quote="A calendar is not a threat model." />
      </section>

      <section className={styles.rail}>
        <div className={styles.railLabel}>
          <p className={`text-label ${styles.quiet}`}>The reframe</p>
          <h2 className="text-lead">Make risk impossible to miss.</h2>
        </div>
        <div className={styles.copy}>
          <p className="text-body">
            The team didn’t want another tool to maintain. They wanted to stop guessing. So the design
            goal became embarrassingly simple to say and genuinely hard to build: make risk impossible
            to miss.
          </p>
          <p className="text-body">
            Two decisions followed from that, and both were about removing humans from the loop rather
            than adding them to it.
          </p>
        </div>
      </section>

      <section className={styles.wrap}>
        <div>
          <div className={styles.claimRow}>
            <p className="text-subhead">Nobody feeds it.</p>
            <p className={`text-body ${styles.quiet}`}>
              The tool reads directly from the automated security-testing tools the teams were already
              running — static code scan, penetration testing, open-source governance, CI/CD build
              data, training records. Any dashboard that depends on a person remembering to update it
              is just a more expensive way to be out of date.
            </p>
          </div>
          <div className={styles.claimRow}>
            <p className="text-subhead">
              It encodes when an assessment is warranted, not just what state things are in.
            </p>
            <p className={`text-body ${styles.quiet}`}>
              That cuts both ways. It pushes genuinely at-risk applications to the front of the line,
              and it gives the team explicit permission to <em>stop</em>{" "}
              re-checking healthy ones so often. Good prioritization isn’t only about what to do next.
              It’s about what you’re allowed to ignore.
            </p>
          </div>
        </div>
      </section>

      {/* 5 · The interface */}
      <section className={styles.wrap}>
        <p className={`text-label ${styles.quiet}`}>The interface, in principle</p>
        <h2 className={`text-display text-headline ${styles.interfaceTitle}`}>One frame. Any signal.</h2>
        <Figure
          src={insights}
          alt="Issue Resolution Time in full: the filters panel narrows eight signals to one question, with the threshold scale and project heatmap beneath."
          caption="The filters narrow eight signals to one question. The answer sits directly below."
        />
      </section>

      <section className={styles.wrap}>
        <div className={styles.lenses}>
          {lenses.map((l) => (
            <Figure key={l.lens} caption={l.lens}>
              <Crop src={l.src} alt={l.alt} ratio={1.3} region={l.region} />
            </Figure>
          ))}
        </div>
        <p className={`text-body ${styles.lensesNote}`}>
          The same frame, three signals: resolution time, training coverage, open issues. The rail
          changes the question; the structure holds.
        </p>
      </section>

      {/* 6 · Three moments, as rows: number, claim, evidence */}
      <section className={styles.wrap}>
        {moments.map((m, i) => (
          <div key={m.title} className={styles.moment}>
            <div>
              <p className={`text-data ${styles.quiet}`}>{String(i + 1).padStart(2, "0")}</p>
              <h3 className="text-subhead">{m.title}</h3>
              <p className={`text-body ${styles.quiet}`}>{m.body}</p>
            </div>
            <Crop src={m.src} alt={m.alt} ratio={m.ratio} region={m.region} />
          </div>
        ))}
      </section>

      {/* 7 · What became possible */}
      <section className={styles.rail}>
        <h2 className="text-lead">What became possible</h2>
        <div>
          <div className={styles.chipsGrid}>
            {chips.map((c) => (
              <div key={c.label}>
                <p className="text-subhead">{c.value}</p>
                <p className={`text-data ${styles.quiet}`}>{c.label}</p>
              </div>
            ))}
          </div>
          <div className={styles.copy}>
            <p className="text-body">
              We delivered a working vision prototype: a transparency layer that lets a security team
              see its own exposure continuously and point limited attention exactly where the evidence
              says it belongs. It reframes the job from{" "}
              <em>assess everything on a cycle and hope</em> to{" "}
              <em>assess what the data is flagging</em> — the quiet
              difference between a process that buckles as the application count climbs and one that
              scales with it.
            </p>
            <p className="text-body">
              This was a vision and proof-of-concept engagement. It was not deployed to production
              during my involvement, so there are no adoption figures to report, and I’d rather say
              that than imply otherwise.
            </p>
          </div>
        </div>
      </section>

      {/* 8 · Reflection */}
      <section className={styles.rail}>
        <h2 className="text-lead">Reflection</h2>
        <div className={styles.copy}>
          <p className="text-body">
            The part I’d revisit is the default thresholds. Handing an organization a slider is only
            empowering if they have some basis for where to put it — and a team that already lacked
            visibility is not well positioned to set its own tolerance on day one. Defaults are a
            design decision I treated as a settings problem.
          </p>
          <p className="text-body">
            The gap I’d close is ownership. The tool is excellent at telling you{" "}
            <em>which</em> application is on fire and completely silent on{" "}
            <em>whose</em> it is. Making risk visible turns out to be the
            easier half; routing it to the person who can act is where a transparency layer either
            becomes an operating system or becomes a very well-designed poster.
          </p>
        </div>
      </section>

      {/* Case nav — curated prev/next from the v3 design */}
      <CaseNav
        prevHref="/work/vmc-aesthetics"
        prevTitle="VMC Aesthetics — a clinic rebuilt around one system"
        nextHref="/work/virtual-tryon-component-library"
        nextTitle="See the shade on your own face before you buy it"
      />
    </div>
  );
}
