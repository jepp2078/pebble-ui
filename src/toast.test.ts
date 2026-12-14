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

  // jsdom does not run CSS animations, so the tests fire animationend
  // themselves: that event is the real completion signal the toast uses.
  const endAnimation = (el: Element) => el.dispatchEvent(new Event('animationend'));

  it('stays in the DOM until the exit animation ends', () => {
    const toast = new Toast({ message: 'Saved' }).show();
    toast.close();
    expect(document.querySelector('.pebble-toast')).not.toBeNull();
  });

  it('removes the toast when the exit animation ends', () => {
    const toast = new Toast({ message: 'Saved' }).show();
    toast.close();
    endAnimation(toast.el);
    expect(document.querySelector('.pebble-toast')).toBeNull();
  });

  it('sets the progress bar duration from the duration option', () => {
    const toast = new Toast({ message: 'Saved', duration: 2500 }).show();
    const bar = toast.el.querySelector<HTMLElement>('.pebble-toast__bar')!;
    expect(bar.style.animationDuration).toBe('2500ms');
  });

  it('leaves the stylesheet duration alone by default', () => {
    const toast = new Toast({ message: 'Saved' }).show();
    const bar = toast.el.querySelector<HTMLElement>('.pebble-toast__bar')!;
    expect(bar.style.animationDuration).toBe('');
  });

  it('closes itself when the progress bar finishes', () => {
    const toast = new Toast({ message: 'Saved' }).show();
    endAnimation(toast.el.querySelector('.pebble-toast__bar')!);
    expect(toast.el.classList.contains('pebble-toast--leaving')).toBe(true);
  });
});
