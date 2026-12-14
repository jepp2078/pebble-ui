/**
 * One shared, visually hidden aria-live region. Screen readers only
 * announce changes to a region that is already in the DOM, so it is
 * created on first use and then reused.
 */
const CLASS = 'pebble-live';

function region(): HTMLElement {
  let el = document.querySelector<HTMLElement>(`.${CLASS}`);
  if (!el) {
    el = document.createElement('div');
    el.className = CLASS;
    el.setAttribute('role', 'status');
    el.setAttribute('aria-live', 'polite');
    el.setAttribute('aria-atomic', 'true');
    document.body.append(el);
  }
  return el;
}

/** Announce a message to screen readers. */
export function announce(message: string): void {
  region().textContent = message;
}
