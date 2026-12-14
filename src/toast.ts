import { getLiveRegion } from './live-region';

export interface ToastOptions {
  message: string;
  /** How long the toast stays up before closing itself, in ms. Default 4000. */
  duration?: number;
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
    if (options.duration !== undefined) {
      this.el.style.setProperty('--pebble-toast-duration', `${options.duration}ms`);
    }

    const text = document.createElement('p');
    text.className = 'pebble-toast__message';
    text.textContent = options.message;

    const bar = document.createElement('div');
    bar.className = 'pebble-toast__bar';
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
    // The bar's animationend bubbles up here; only our own exit animation counts.
    const onEnd = (e: Event) => {
      if (e.target !== this.el) return;
      this.el.removeEventListener('animationend', onEnd);
      this.el.remove();
    };
    this.el.addEventListener('animationend', onEnd);
  }
}
