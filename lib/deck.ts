/** Pages built from viewport slides. They overlay the header and end on their own contact slide. */
const DECK_PATHS = ["/", "/personal", "/resume"];

export function isDeckPath(pathname: string): boolean {
  return DECK_PATHS.includes(pathname.replace(/\/$/, "") || "/");
}
