import type { ReactNode } from "react";
import { renderInlineMarkdown } from "@/lib/markdown";
import HeroReveal from "./HeroReveal";

export interface HeroProps {
  eyebrow: string;
  headline: string;
  lede?: string;
  /** "divider" renders the lede in a bordered row below a rule (Home); "plain" floats it under the headline. Defaults to "plain". */
  ledeVariant?: "plain" | "divider";
  /** Home's headline runs larger than the sub-pages'. Defaults to "compact". */
  size?: "large" | "compact";
  /**
   * Cursor-hole image-reveal effect: a placeholder image sits behind a paper-colored
   * overlay. Moving the cursor punches a soft circular hole in the overlay (CSS mask
   * driven by --mx/--my, updated imperatively for performance). The button permanently
   * toggles the whole overlay on/off, independent of cursor position.
   */
  showReveal?: boolean;
  revealLabel?: string;
  /** Corner the placeholder caption anchors to — the toggle button is always bottom-right. Defaults to "left". */
  revealAlign?: "left" | "right";
  /** Optional "← back" link above the eyebrow, used by case covers that sit under an index page. */
  backHref?: string;
  backLabel?: string;
  /** Content set opposite the lede in the "divider" row — e.g. a live-site link. */
  ledeAside?: ReactNode;
  /**
   * Render the headline's emphasis in the serif face rather than the display
   * face. The Cookbook cover sets its accent word in italic Newsreader against
   * a Pagio headline; every other hero keeps the emphasis in Pagio.
   */
  serifAccent?: boolean;
}

/** Renders the Markdown on the server, so the browser never downloads the parser. */
export default function Hero({ eyebrow, headline, lede, ...rest }: HeroProps) {
  return (
    <HeroReveal
      {...rest}
      eyebrowHtml={renderInlineMarkdown(eyebrow)}
      headlineHtml={renderInlineMarkdown(headline)}
      ledeHtml={lede ? renderInlineMarkdown(lede) : undefined}
    />
  );
}
