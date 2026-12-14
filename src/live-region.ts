const REGION_CLASS = 'pebble-live-region';

/**
 * Returns the shared polite live region, creating it in document.body the
 * first time. Screen readers only announce changes to a region that is
 * already in the DOM, so it is created before any text goes in.
 */
export function getLiveRegion(): HTMLElement {
  const existing = document.querySelector<HTMLElement>(`.${REGION_CLASS}`);
  if (existing) return existing;

  const region = document.createElement('div');
  region.className = REGION_CLASS;
  region.setAttribute('role', 'status');
  region.setAttribute('aria-live', 'polite');
  region.setAttribute('aria-atomic', 'true');
  document.body.append(region);
  return region;
}

/**
 * Announces a message to screen readers. The region is cleared first and
 * filled on the next frame, so a new region is in place before its text
 * changes and repeating the same message is announced again.
 */
export function announce(message: string): void {
  const region = getLiveRegion();
  region.textContent = '';
  requestAnimationFrame(() => {
    region.textContent = message;
  });
}
