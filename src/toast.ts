import { announce } from './live-region';

export interface ToastOptions {
  message: string;
  /** How long the toast stays up, in ms. Defaults to the CSS value (4s). */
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

    const text = document.createElement('p');
    text.className = 'pebble-toast__message';
    text.textContent = options.message;

    const bar = document.createElement('div');
    bar.className = 'pebble-toast__bar';
    // Timing stays in CSS: the option only sets the bar's animation length.
    if (options.duration !== undefined) {
      bar.style.animationDuration = `${options.duration}ms`;
    }
    bar.addEventListener('animationend', () => this.close(), { once: true });

    this.el.append(text, bar);
  }

  show(parent: HTMLElement = document.body): this {
    parent.append(this.el);
    announce(this.options.message);
    return this;
  }

  close(): void {
    if (this.closing) return;
    this.closing = true;
    this.el.classList.add('pebble-toast--leaving');
    // The bar's animationend bubbles up here too; only our own exit animation counts.
    const onEnd = (e: Event) => {
      if (e.target !== this.el) return;
      this.el.removeEventListener('animationend', onEnd);
      this.el.remove();
    };
    this.el.addEventListener('animationend', onEnd);
  }
}
