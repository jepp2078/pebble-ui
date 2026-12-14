import { afterEach, describe, expect, it } from 'vitest';
import { Toast } from './toast';

afterEach(() => {
  document.body.innerHTML = '';
});

// jsdom runs no CSS animations, so fire the event the browser would.
// Real animationend events bubble.
const endAnimation = (el: Element) =>
  el.dispatchEvent(new Event('animationend', { bubbles: true }));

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

  it('stays in the DOM until its exit animation ends', () => {
    const toast = new Toast({ message: 'Saved' }).show();
    toast.close();
    expect(document.querySelector('.pebble-toast')).not.toBeNull();
  });

  it('removes the toast after its exit animation', () => {
    const toast = new Toast({ message: 'Saved' }).show();
    toast.close();
    endAnimation(toast.el);
    expect(document.querySelector('.pebble-toast')).toBeNull();
  });

  it('starts leaving when its progress bar finishes', () => {
    const toast = new Toast({ message: 'Saved' }).show();
    endAnimation(toast.el.querySelector('.pebble-toast__bar')!);
    expect(toast.el.classList.contains('pebble-toast--leaving')).toBe(true);
    expect(document.querySelector('.pebble-toast')).not.toBeNull();
  });
});
