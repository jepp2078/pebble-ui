let region: HTMLElement | null = null;

/**
 * The shared polite live region that toasts are announced from.
 * Created on first use; screen readers only announce content inserted
 * into a live region that already exists in the page.
 */
export function getLiveRegion(doc: Document = document): HTMLElement {
  if (region?.isConnected && region.ownerDocument === doc) return region;
  region = doc.createElement('div');
  region.className = 'pebble-live-region';
  region.setAttribute('role', 'status');
  region.setAttribute('aria-live', 'polite');
  doc.body.append(region);
  return region;
}
