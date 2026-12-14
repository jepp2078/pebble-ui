import { announce } from './live-region';

export interface ToastOptions {
  message: string;
  /**
   * How long the toast stays up, in milliseconds. Sets the progress bar's
   * animation-duration, so CSS still decides when it closes.
   * Defaults to the stylesheet's value (4s).
   */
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
    this.el.addEventListener('animationend', () => this.el.remove(), { once: true });
  }
}
