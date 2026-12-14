export interface ToastOptions {
  message: string;
  /** How long the toast stays up, in milliseconds. Defaults to the CSS value (4s). */
  duration?: number;
}

let liveRegion: HTMLElement | null = null;

/**
 * The shared polite live region toasts are shown in. It is created once and
 * kept in the DOM, so screen readers announce each toast added to it.
 */
function getLiveRegion(): HTMLElement {
  if (liveRegion?.isConnected) return liveRegion;
  liveRegion = document.createElement('div');
  liveRegion.className = 'pebble-live-region';
  liveRegion.setAttribute('role', 'status');
  liveRegion.setAttribute('aria-live', 'polite');
  document.body.append(liveRegion);
  return liveRegion;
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

  show(parent: HTMLElement = getLiveRegion()): this {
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
