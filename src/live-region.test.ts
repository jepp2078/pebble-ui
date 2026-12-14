import { afterEach, describe, expect, it } from 'vitest';
import { getLiveRegion } from './live-region';
import { Toast } from './toast';

afterEach(() => {
  document.body.innerHTML = '';
});

describe('live region', () => {
  it('is a polite status region', () => {
    const region = getLiveRegion();
    expect(region.getAttribute('role')).toBe('status');
    expect(region.getAttribute('aria-live')).toBe('polite');
  });

  it('is created once and reused', () => {
    expect(getLiveRegion()).toBe(getLiveRegion());
    expect(document.querySelectorAll('.pebble-live-region')).toHaveLength(1);
  });

  it('is recreated if removed from the page', () => {
    const first = getLiveRegion();
    first.remove();
    const second = getLiveRegion();
    expect(second).not.toBe(first);
    expect(second.isConnected).toBe(true);
  });

  it('holds toasts by default', () => {
    const toast = new Toast({ message: 'Saved' }).show();
    expect(toast.el.parentElement).toBe(getLiveRegion());
  });
});
