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

    toast.el.dispatchEvent(new Event('animationend'));
    expect(document.querySelector('.pebble-toast')).toBeNull();
  });

  it('starts closing when the progress bar finishes', () => {
    const toast = new Toast({ message: 'Saved' }).show();
    toast.el.querySelector('.pebble-toast__bar')!.dispatchEvent(new Event('animationend'));
    expect(toast.el.classList.contains('pebble-toast--leaving')).toBe(true);
  });

  it('uses the duration option for the progress bar', () => {
    const toast = new Toast({ message: 'Saved', duration: 1500 }).show();
    const bar = toast.el.querySelector<HTMLElement>('.pebble-toast__bar')!;
    expect(bar.style.animationDuration).toBe('1500ms');
  });

  it('leaves the bar duration to CSS by default', () => {
    const toast = new Toast({ message: 'Saved' }).show();
    const bar = toast.el.querySelector<HTMLElement>('.pebble-toast__bar')!;
    expect(bar.style.animationDuration).toBe('');
  });

  it('mounts into a polite live region', () => {
    const toast = new Toast({ message: 'Saved' }).show();
    const region = toast.el.parentElement!;
    expect(region.getAttribute('aria-live')).toBe('polite');
    expect(region.getAttribute('role')).toBe('status');
  });

  it('shares one live region between toasts', () => {
    new Toast({ message: 'One' }).show();
    new Toast({ message: 'Two' }).show();
    expect(document.querySelectorAll('[aria-live]')).toHaveLength(1);
    expect(document.querySelectorAll('[aria-live] .pebble-toast')).toHaveLength(2);
  });
});
