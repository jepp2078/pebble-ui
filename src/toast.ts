export interface ToastOptions {
  message: string;
  /** How long the toast stays up, in milliseconds. Defaults to the CSS value (4s). */
  duration?: number;
}

const REGION_CLASS = 'pebble-toast-region';

/**
 * The shared polite live region toasts mount into, so screen readers
 * announce each message without moving focus. Created on first use.
 */
export function getToastRegion(doc: Document = document): HTMLElement {
  let region = doc.querySelector<HTMLElement>(`.${REGION_CLASS}`);
  if (!region) {
    region = doc.createElement('div');
    region.className = REGION_CLASS;
    region.setAttribute('role', 'status');
    region.setAttribute('aria-live', 'polite');
    doc.body.append(region);
  }
  return region;
}

/**
 * A toast that dismisses itself when its progress bar finishes.
 * All timing lives in CSS: the bar's animation decides when the toast
 * closes, and the exit animation decides when it leaves the DOM.
 */
export class Toast {
  readonly el: HTMLElement;
  private closing = false;

  constructor(private readonly options: ToastOptions) {
    this.el = document.createElement('div');
    this.el.className = 'pebble-toast';

    const text = document.createElement('p');
    text.className = 'pebble-toast__message';
    text.textContent = options.message;

    const bar = document.createElement('div');
    bar.className = 'pebble-toast__bar';
    if (options.duration !== undefined) {
      bar.style.animationDuration = `${options.duration}ms`;
    }
    bar.addEventListener('animationend', () => this.close(), { once: true });

    this.el.append(text, bar);
  }

  /** Mounts the toast; by default into the shared aria-live region. */
  show(parent: HTMLElement = getToastRegion()): this {
    parent.append(this.el);
    return this;
  }

  close(): void {
    if (this.closing) return;
    this.closing = true;
    this.el.classList.add('pebble-toast--leaving');
    this.el.addEventListener('animationend', () => this.el.remove(), { once: true });
  }
}
