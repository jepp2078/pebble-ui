import { afterEach, describe, expect, it } from 'vitest';
import { Modal } from './modal';

afterEach(() => {
  document.body.innerHTML = '';
});

describe('Modal', () => {
  it('renders as a dialog', () => {
    new Modal({ title: 'Delete file?', content: 'This cannot be undone.' }).open();
    const dialog = document.querySelector('[role="dialog"]');
    expect(dialog?.querySelector('h2')?.textContent).toBe('Delete file?');
  });

  it('is removed after its exit animation', () => {
    const modal = new Modal({ title: 'Hi', content: 'There' }).open();
    modal.close();
    modal.el.dispatchEvent(new Event('animationend'));
    expect(document.querySelector('.pebble-modal')).toBeNull();
  });

  it('closes from its button', () => {
    const modal = new Modal({ title: 'Hi', content: 'There' }).open();
    modal.el.querySelector<HTMLButtonElement>('.pebble-modal__close')?.click();
    expect(modal.el.classList.contains('pebble-modal--leaving')).toBe(true);
  });

  it('closes on Escape by default', () => {
    const modal = new Modal({ title: 'Hi', content: 'There' }).open();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    expect(modal.el.classList.contains('pebble-modal--leaving')).toBe(true);
  });

  it('ignores Escape when closeOnEscape is false', () => {
    const modal = new Modal({ title: 'Hi', content: 'There', closeOnEscape: false }).open();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    expect(modal.el.classList.contains('pebble-modal--leaving')).toBe(false);
  });

  it('ignores other keys', () => {
    const modal = new Modal({ title: 'Hi', content: 'There' }).open();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    expect(modal.el.classList.contains('pebble-modal--leaving')).toBe(false);
    modal.close();
  });
});
