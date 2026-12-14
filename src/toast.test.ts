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

  it('stays in the DOM until the exit animation ends', () => {
    const toast = new Toast({ message: 'Saved' }).show();
    toast.close();
    expect(document.querySelector('.pebble-toast')).not.toBeNull();
  });

  it('removes the toast when the exit animation ends', () => {
    const toast = new Toast({ message: 'Saved' }).show();
    toast.close();
    // jsdom doesn't run CSS animations, so fire the event the toast waits for.
    toast.el.dispatchEvent(new Event('animationend'));
    expect(document.querySelector('.pebble-toast')).toBeNull();
  });

  it('sets its lifetime from duration', () => {
    const toast = new Toast({ message: 'Saved', duration: 2500 }).show();
    expect(toast.el.style.getPropertyValue('--pebble-toast-duration')).toBe('2500ms');
  });

  it('leaves the default lifetime to CSS when no duration is given', () => {
    const toast = new Toast({ message: 'Saved' }).show();
    expect(toast.el.style.getPropertyValue('--pebble-toast-duration')).toBe('');
  });

  it('closes itself when the progress bar finishes', () => {
    const toast = new Toast({ message: 'Saved' }).show();
    toast.el.querySelector('.pebble-toast__bar')!.dispatchEvent(new Event('animationend', { bubbles: true }));
    expect(toast.el.classList.contains('pebble-toast--leaving')).toBe(true);
    expect(document.querySelector('.pebble-toast')).not.toBeNull();
  });
});
