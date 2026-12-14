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

  it('closes when the progress bar finishes', () => {
    const toast = new Toast({ message: 'Saved' }).show();
    toast.el.querySelector('.pebble-toast__bar')!.dispatchEvent(new Event('animationend'));
    expect(toast.el.classList.contains('pebble-toast--leaving')).toBe(true);
  });

  it('sets the progress bar length from duration', () => {
    const toast = new Toast({ message: 'Saved', duration: 2500 }).show();
    const bar = toast.el.querySelector<HTMLElement>('.pebble-toast__bar')!;
    expect(bar.style.animationDuration).toBe('2500ms');
  });

  it('leaves the CSS duration alone by default', () => {
    const toast = new Toast({ message: 'Saved' }).show();
    const bar = toast.el.querySelector<HTMLElement>('.pebble-toast__bar')!;
    expect(bar.style.animationDuration).toBe('');
  });

  it('stays in the DOM until the exit animation ends', () => {
    const toast = new Toast({ message: 'Saved' }).show();
    toast.close();
    expect(document.querySelector('.pebble-toast')).not.toBeNull();

    // jsdom runs no CSS animations, so fire the event the browser would.
    toast.el.dispatchEvent(new Event('animationend'));
    expect(document.querySelector('.pebble-toast')).toBeNull();
  });
});
