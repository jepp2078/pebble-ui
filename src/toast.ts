export interface ToastOptions {
  message: string;
  /** How long the toast stays up, in milliseconds. Defaults to the CSS value (4s). */
  duration?: number;
}

let region: HTMLElement | undefined;

/** The shared live region toasts go into, so screen readers announce them. */
function toastRegion(): HTMLElement {
  if (!region?.isConnected) {
    region = document.createElement('div');
    region.className = 'pebble-toast-region';
    region.setAttribute('role', 'status');
    region.setAttribute('aria-live', 'polite');
    document.body.append(region);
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
      this.el.style.setProperty('--pebble-toast-duration', `${options.duration}ms`);
    }
    bar.addEventListener('animationend', () => this.close(), { once: true });

    this.el.append(text, bar);
  }

  /** Shows the toast in the shared live region, or in `parent` if given. */
  show(parent: HTMLElement = toastRegion()): this {
    parent.append(this.el);
    return this;
  }

  close(): void {
    if (this.closing) return;
    this.closing = true;
    this.el.classList.add('pebble-toast--leaving');
    // animationend bubbles: ignore the bar's, which is what called close().
    const onEnd = (e: Event) => {
      if (e.target !== this.el) return;
      this.el.removeEventListener('animationend', onEnd);
      this.el.remove();
    };
    this.el.addEventListener('animationend', onEnd);
  }
}
