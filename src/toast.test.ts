import { afterEach, describe, expect, it } from 'vitest';
import { Toast } from './toast';

afterEach(() => {
  document.body.innerHTML = '';
});

describe('Toast', () => {
  it('shows the message', () => {
    new Toast({ message: 'Saved' }).show();
    expect(document.querySelector('.pebble-toast__message')?.textContent).toBe('Saved');
  });

  it('starts leaving when closed', () => {
    const toast = new Toast({ message: 'Saved' }).show();
    toast.close();
    expect(toast.el.classList.contains('pebble-toast--leaving')).toBe(true);
  });

  it('is removed after its exit animation', () => {
    const toast = new Toast({ message: 'Saved' }).show();
    toast.close();
    toast.el.dispatchEvent(new Event('animationend'));
    expect(document.querySelector('.pebble-toast')).toBeNull();
  });

  it('passes duration to CSS', () => {
    const toast = new Toast({ message: 'Saved', duration: 2500 }).show();
    expect(toast.el.style.getPropertyValue('--pebble-toast-duration')).toBe('2500ms');
  });

  it('leaves duration to CSS by default', () => {
    const toast = new Toast({ message: 'Saved' }).show();
    expect(toast.el.style.getPropertyValue('--pebble-toast-duration')).toBe('');
  });
});
