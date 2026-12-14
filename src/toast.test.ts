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

  it('sets its lifetime from duration', () => {
    const toast = new Toast({ message: 'Saved', duration: 1500 }).show();
    expect(toast.el.style.getPropertyValue('--pebble-toast-duration')).toBe('1500ms');
  });

  it('leaves the lifetime to CSS without duration', () => {
    const toast = new Toast({ message: 'Saved' }).show();
    expect(toast.el.style.getPropertyValue('--pebble-toast-duration')).toBe('');
  });

  it('starts leaving when its progress bar finishes', () => {
    const toast = new Toast({ message: 'Saved' }).show();
    endAnimation(toast.el.querySelector('.pebble-toast__bar')!);
    expect(toast.el.classList.contains('pebble-toast--leaving')).toBe(true);
    expect(document.querySelector('.pebble-toast')).not.toBeNull();
  });

  it('shows in a polite live region', () => {
    const toast = new Toast({ message: 'Saved' }).show();
    const region = toast.el.parentElement;
    expect(region?.getAttribute('aria-live')).toBe('polite');
    expect(region?.getAttribute('role')).toBe('status');
  });

  it('shares one live region between toasts', () => {
    const a = new Toast({ message: 'One' }).show();
    const b = new Toast({ message: 'Two' }).show();
    expect(a.el.parentElement).toBe(b.el.parentElement);
    expect(document.querySelectorAll('.pebble-toast-region')).toHaveLength(1);
  });

  it('uses a given parent instead of the live region', () => {
    const parent = document.createElement('section');
    document.body.append(parent);
    const toast = new Toast({ message: 'Saved' }).show(parent);
    expect(toast.el.parentElement).toBe(parent);
  });
});
