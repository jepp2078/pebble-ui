/**
 * The shared polite live region that toasts are shown in.
 * It is created once and kept in the document, because screen readers only
 * announce changes inside a live region that already exists.
 */
export function getLiveRegion(doc: Document = document): HTMLElement {
  const existing = doc.querySelector<HTMLElement>('.pebble-live-region');
  if (existing) return existing;

  const region = doc.createElement('div');
  region.className = 'pebble-live-region';
  region.setAttribute('role', 'status');
  region.setAttribute('aria-live', 'polite');
  doc.body.append(region);
  return region;
}
