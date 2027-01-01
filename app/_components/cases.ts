/** The nine cases as the home index lists them. `href` is the slide each row jumps to. */
export interface IndexCase {
  slug: string;
  name: string;
  client: string;
  kind: string;
  when: string;
  href: string;
}

export const INDEX_CASES: IndexCase[] = [
  { slug: "vmc-aesthetics", name: "VMC Aesthetics", client: "VMC Aesthetics and Wellness", kind: "Branding", when: "2025", href: "#vmc-aesthetics" },
  { slug: "vitality", name: "Vitality", client: "A second wellness venture", kind: "Brand & product vision", when: "Ongoing", href: "#vitality" },
  { slug: "dine-safe-passage", name: "Safe Passage", client: "Safe Passage NEMT", kind: "Branding & strategy", when: "2026", href: "#safe-passage" },
  { slug: "security-assessment-tool", name: "Security assessment", client: "An enterprise security organization", kind: "Product design", when: "EPAM", href: "#security-assessment" },
  { slug: "virtual-tryon-component-library", name: "Virtual try-on", client: "A global cosmetics company", kind: "Design systems", when: "EPAM", href: "#virtual-try-on" },
  { slug: "asset-movement-delivery", name: "Asset movement", client: "A logistics organization", kind: "Service design", when: "EPAM", href: "#asset-movement" },
  { slug: "branch-communication-vision", name: "Branch communication", client: "A financial services institution", kind: "Product vision", when: "EPAM", href: "#branch-communication" },
  { slug: "internal-content-hub", name: "Internal content hub", client: "An enterprise organization", kind: "Content strategy", when: "EPAM", href: "#content-hub" },
  { slug: "ux-showcase", name: "UX research arc", client: "A major cloud-data platform", kind: "UX research", when: "EPAM", href: "#ux-research" },
];
