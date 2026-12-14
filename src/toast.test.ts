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

  it('shows toasts inside one polite live region', () => {
    const a = new Toast({ message: 'One' }).show();
    const b = new Toast({ message: 'Two' }).show();
    const regions = document.querySelectorAll('[aria-live="polite"]');
    expect(regions).toHaveLength(1);
    expect(regions[0].contains(a.el) && regions[0].contains(b.el)).toBe(true);
  });

  it('uses the CSS duration by default', () => {
    const toast = new Toast({ message: 'Saved' }).show();
    const bar = toast.el.querySelector<HTMLElement>('.pebble-toast__bar');
    expect(bar?.style.animationDuration).toBe('');
  });

  it('sets the bar duration from the duration option', () => {
    const toast = new Toast({ message: 'Saved', duration: 2500 }).show();
    const bar = toast.el.querySelector<HTMLElement>('.pebble-toast__bar');
    expect(bar?.style.animationDuration).toBe('2500ms');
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
});
