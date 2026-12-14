import { afterEach, describe, expect, it } from 'vitest';
import { Toast } from './toast';

// jsdom runs no CSS animations, so fire the end event the browser would.
const finishAnimation = (el: Element) =>
  el.dispatchEvent(new Event('animationend', { bubbles: true }));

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

  it('stays in the DOM until the exit animation ends', () => {
    const toast = new Toast({ message: 'Saved' }).show();
    toast.close();
    expect(document.querySelector('.pebble-toast')).not.toBeNull();
  });

  it('removes the toast when the exit animation ends', () => {
    const toast = new Toast({ message: 'Saved' }).show();
    toast.close();
    finishAnimation(toast.el);
    expect(document.querySelector('.pebble-toast')).toBeNull();
  });

  it('closes when the progress bar finishes', () => {
    const toast = new Toast({ message: 'Saved' }).show();
    finishAnimation(toast.el.querySelector('.pebble-toast__bar')!);
    expect(toast.el.classList.contains('pebble-toast--leaving')).toBe(true);
    expect(document.querySelector('.pebble-toast')).not.toBeNull();
  });

  it('sets the bar animation length from duration', () => {
    const toast = new Toast({ message: 'Saved', duration: 2500 }).show();
    const bar = toast.el.querySelector<HTMLElement>('.pebble-toast__bar')!;
    expect(bar.style.animationDuration).toBe('2500ms');
  });

  it('leaves the bar on the CSS default without duration', () => {
    const toast = new Toast({ message: 'Saved' }).show();
    const bar = toast.el.querySelector<HTMLElement>('.pebble-toast__bar')!;
    expect(bar.style.animationDuration).toBe('');
  });
});
