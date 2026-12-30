/**
 * How far below the viewport's top a followed anchor lands, so the sticky
 * masthead never covers a heading. `--anchor-offset` in styles.scss is the one
 * definition: CSS uses it as scroll-margin-top for plain fragment navigation,
 * and the router's scroller, which ignores scroll-margin, gets it from here.
 */
export function anchorOffset(document: Document): number {
  const root = getComputedStyle(document.documentElement);
  return parseFloat(root.getPropertyValue('--anchor-offset')) || 0;
}
