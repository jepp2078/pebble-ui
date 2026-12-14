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

  it('removes the toast after close', () => {
    const toast = new Toast({ message: 'Saved' }).show();
    toast.close();
    // jsdom runs no CSS animations, so fire the exit animation's end ourselves.
    toast.el.dispatchEvent(new Event('animationend'));
    expect(document.querySelector('.pebble-toast')).toBeNull();
  });

  it('sets the bar duration from the duration option', () => {
    const toast = new Toast({ message: 'Saved', duration: 1500 }).show();
    const bar = toast.el.querySelector<HTMLElement>('.pebble-toast__bar');
    expect(bar?.style.getPropertyValue('--pebble-toast-duration')).toBe('1500ms');
  });

  it('leaves the CSS default when no duration is given', () => {
    const toast = new Toast({ message: 'Saved' }).show();
    const bar = toast.el.querySelector<HTMLElement>('.pebble-toast__bar');
    expect(bar?.style.getPropertyValue('--pebble-toast-duration')).toBe('');
  });
});
