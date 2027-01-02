import CopyEmailButton from "@/components/CopyEmailButton";
import { At, Painting, Slide, deck } from "@/components/Deck";
import ArrowLink from "@/components/ArrowLink";
import type { SiteConfig } from "@/lib/types";
import classNames from "classnames";
import styles from "./ContactSlide.module.css";

/** The last slide. It takes the place of the site footer on the slide pages. */
export default function ContactSlide({ config, more }: { config: SiteConfig; more: { label: string; href: string } }) {
  const linkedin = config.footer.links.find((link) => link.label === "LinkedIn");
  return (
    <Slide id="contact" label="Contact" ground="ink" header="solid" className={styles.slide}>
      <At x={0} y={0} w={1440} h={517} className={classNames(deck.bleed, styles.art)}>
        <Painting src="contact" className={styles.tiles} />
      </At>
      <At x={48} y={552} fit="art" w={150} enter="pop" delay={1900} className={deck.deskOnly} aria-hidden>
        <img src="/logo-final.svg" alt="" className={styles.mark} />
      </At>
      <At x={48} y={872} w={600} enter="rise" delay={1500} className={styles.copy}>
        <CopyEmailButton email={config.email} className={styles.pill} toastClassName={styles.toast}>
          Copy {config.email}
        </CopyEmailButton>
      </At>
      <At x={792} y={880} w={600}>
        <ul className={styles.links}>
          {linkedin && (
            <li>
              <ArrowLink href={linkedin.href}>LinkedIn</ArrowLink>
            </li>
          )}
          <li>
            <ArrowLink href="/resume">Résumé</ArrowLink>
          </li>
          <li>
            <ArrowLink href={more.href}>{more.label}</ArrowLink>
          </li>
        </ul>
      </At>
      <At x={48} y={972} w={1344} className={styles.legal}>
        <p className={classNames(deck.small, deck.muted)}>Copyright {new Date().getFullYear()}</p>
      </At>
    </Slide>
  );
}
