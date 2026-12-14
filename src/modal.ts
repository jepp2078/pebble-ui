export interface ModalOptions {
  title: string;
  content: string;
  /** Close when Escape is pressed while the modal is open. Defaults to true. */
  closeOnEscape?: boolean;
}

/** A modal dialog with a CSS enter and exit animation. */
export class Modal {
  readonly el: HTMLElement;
  private closing = false;
  private readonly onKeydown = (e: KeyboardEvent) => {
    if (e.key === 'Escape') this.close();
  };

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
    if (this.options.closeOnEscape ?? true) {
      document.addEventListener('keydown', this.onKeydown);
    }
    return this;
  }

  close(): void {
    if (this.closing) return;
    this.closing = true;
    document.removeEventListener('keydown', this.onKeydown);
    this.el.classList.add('pebble-modal--leaving');
    this.el.addEventListener('animationend', () => this.el.remove(), { once: true });
  }
}
