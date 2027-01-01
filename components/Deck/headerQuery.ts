/**
 * Asks what is behind the site header and answers with the type color that
 * reads on it. The name and the links are asked separately, because a painting
 * can be light on one side and dark on the other.
 */
type Tone = "ink" | "paper";

export interface HeaderTones {
  /** The slide's own header treatment, for the bar behind the type. */
  ground: string;
  mark: string;
  nav: string;
}

const COLUMNS = 48;
const ROWS = 32;
const INK = 0.0103;
const PAPER = 0.877;
/** WCAG AA for small type. Below it the header also gets a veil. */
const ENOUGH = 4.5;

type Grid = { light: Float32Array; alpha: Float32Array };

function linear(channel: number) {
  const c = channel / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

function luminance(r: number, g: number, b: number) {
  return 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b);
}

/** A thumbnail of the picture's brightness, read once per file. */
function readGrid(image: HTMLImageElement): Grid | null {
  const canvas = document.createElement("canvas");
  canvas.width = COLUMNS;
  canvas.height = ROWS;
  const context = canvas.getContext("2d");
  if (!context) return null;
  context.drawImage(image, 0, 0, COLUMNS, ROWS);
  const { data } = context.getImageData(0, 0, COLUMNS, ROWS);
  const light = new Float32Array(COLUMNS * ROWS);
  const alpha = new Float32Array(COLUMNS * ROWS);
  for (let i = 0; i < light.length; i++) {
    light[i] = luminance(data[i * 4] ?? 0, data[i * 4 + 1] ?? 0, data[i * 4 + 2] ?? 0);
    alpha[i] = (data[i * 4 + 3] ?? 255) / 255;
  }
  return { light, alpha };
}

function pick(samples: number[]): { tone: Tone; veil: boolean } {
  const sorted = [...samples].sort((a, b) => a - b);
  // Leaves out the few darkest and lightest points, so one leaf can't decide.
  const edge = Math.floor(sorted.length * 0.1);
  const dark = sorted[edge] ?? 0;
  const light = sorted[sorted.length - 1 - edge] ?? 1;
  const ink = (dark + 0.05) / (INK + 0.05);
  const paper = (PAPER + 0.05) / (light + 0.05);
  const tone = ink >= paper ? "ink" : "paper";
  return { tone, veil: Math.max(ink, paper) < ENOUGH };
}

/** A picture's own opacity times that of everything around it. */
function opacityOf(element: HTMLElement, slide: HTMLElement) {
  let opacity = 1;
  for (let node: HTMLElement | null = element; node && node !== slide; node = node.parentElement) opacity *= Number(getComputedStyle(node).opacity);
  return opacity;
}

export function createHeaderQuery() {
  const grids = new Map<string, Grid | null>();
  const stacked = window.matchMedia("(max-width: 1100px), (max-aspect-ratio: 1 / 1)");

  return function query(slide: HTMLElement): HeaderTones {
    const ground = slide.dataset.header ?? "ink";
    const fixed: Tone = ground === "paper" ? "paper" : "ink";
    // A solid bar needs no answer, and stacked slides put their own ground behind the header.
    if (ground === "solid" || (stacked.matches && ground !== "clear")) return { ground, mark: fixed, nav: fixed };

    const layers = Array.from(slide.querySelectorAll<HTMLElement>("[data-ground], img"))
      .map((element) => ({ element, box: element.getBoundingClientRect() }))
      .filter(({ box }) => box.top < 64 && box.bottom > 0 && box.width > 0)
      .map((layer) => ({ ...layer, opacity: opacityOf(layer.element, slide) }));
    const base = fixed === "paper" ? INK : PAPER;

    function at(x: number, y: number) {
      let value = base;
      for (const { element, box, opacity } of layers) {
        if (x < box.left || x > box.right || y < box.top || y > box.bottom) continue;
        if (!(element instanceof HTMLImageElement)) {
          value = (element.dataset.ground === "ink" ? INK : PAPER) * opacity + value * (1 - opacity);
          continue;
        }
        if (!element.complete || !element.naturalWidth) continue;
        const file = element.currentSrc;
        if (!grids.has(file)) grids.set(file, readGrid(element));
        const grid = grids.get(file);
        if (!grid) continue;
        const { objectFit, objectPosition } = getComputedStyle(element);
        const across = box.width / element.naturalWidth;
        const down = box.height / element.naturalHeight;
        const cover = objectFit === "cover" ? Math.max(across, down) : 0;
        const width = cover ? element.naturalWidth * cover : box.width;
        const height = cover ? element.naturalHeight * cover : box.height;
        const [fx = 50, fy = 50] = objectPosition.split(" ").map(parseFloat);
        const u = (x - box.left + ((width - box.width) * fx) / 100) / width;
        const v = (y - box.top + ((height - box.height) * fy) / 100) / height;
        const cell = Math.min(ROWS - 1, Math.floor(v * ROWS)) * COLUMNS + Math.min(COLUMNS - 1, Math.floor(u * COLUMNS));
        const alpha = (grid.alpha[cell] ?? 0) * opacity;
        value = (grid.light[cell] ?? value) * alpha + value * (1 - alpha);
      }
      return value;
    }

    function under(selector: string) {
      const box = document.querySelector(selector)?.getBoundingClientRect();
      if (!box) return [base];
      const samples: number[] = [];
      for (let row = 1; row <= 3; row++) {
        for (let column = 0; column <= 10; column++) samples.push(at(box.left + (box.width * column) / 10, box.top + (box.height * row) / 4));
      }
      return samples;
    }

    const mark = pick(under("[data-header-mark]"));
    const nav = pick(under("[data-header-nav]"));
    if (!mark.veil && !nav.veil) return { ground, mark: mark.tone, nav: nav.tone };
    // One veil lies behind both sides, so they share its tone.
    const both = `${pick([...under("[data-header-mark]"), ...under("[data-header-nav]")]).tone} veil`;
    return { ground, mark: both, nav: both };
  };
}
