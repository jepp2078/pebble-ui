export interface ModalOptions {
  title: string;
  content: string;
}

/** A modal dialog with a CSS enter and exit animation. */
export class Modal {
  readonly el: HTMLElement;
  private closing = false;

  constructor(private readonly options: ModalOptions) {
    this.el = document.createElement('div');
    this.el.className = 'pebble-modal';
    this.el.setAttribute('role', 'dialog');
    this.el.setAttribute('aria-modal', 'true');

    const title = document.createElement('h2');
    title.className = 'pebble-modal__title';
    title.textContent = options.title;

    const body = document.createElement('div');
    body.className = 'pebble-modal__body';
    body.textContent = options.content;

    const button = document.createElement('button');
    button.className = 'pebble-modal__close';
    button.type = 'button';
    button.textContent = 'Close';
    button.addEventListener('click', () => this.close());

    this.el.append(title, body, button);
  }

  open(parent: HTMLElement = document.body): this {
    parent.append(this.el);
    return this;
  }

  close(): void {
    if (this.closing) return;
    this.closing = true;
    this.el.classList.add('pebble-modal--leaving');
    this.el.addEventListener('animationend', () => this.el.remove(), { once: true });
  }
}
