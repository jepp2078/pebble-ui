/**
 * One shared, visually hidden live region for announcements.
 * It lives on document.body for the page's lifetime: screen readers only
 * announce changes to a live region that already existed before the change.
 */
export function liveRegion(): HTMLElement {
  const existing = document.querySelector<HTMLElement>('.pebble-live');
  if (existing) return existing;

  const region = document.createElement('div');
  region.className = 'pebble-live';
  region.setAttribute('role', 'status');
  region.setAttribute('aria-live', 'polite');
  region.setAttribute('aria-atomic', 'true');
  document.body.append(region);
  return region;
}

/** Announce a message to screen readers through the shared live region. */
export function announce(message: string): void {
  const region = liveRegion();
  // Clear first so repeating the same message is announced again.
  region.textContent = '';
  region.textContent = message;
}
