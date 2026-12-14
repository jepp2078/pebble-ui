import { afterEach, describe, expect, it } from 'vitest';
import { getLiveRegion } from './live-region';
import { Toast } from './toast';

afterEach(() => {
  document.body.innerHTML = '';
});

describe('live region', () => {
  it('is a polite status region', () => {
    const region = getLiveRegion();
    expect(region.getAttribute('aria-live')).toBe('polite');
    expect(region.getAttribute('role')).toBe('status');
  });

  it('is created only once', () => {
    expect(getLiveRegion()).toBe(getLiveRegion());
    expect(document.querySelectorAll('.pebble-live-region')).toHaveLength(1);
  });

  it('holds toasts by default', () => {
    const toast = new Toast({ message: 'Saved' }).show();
    expect(toast.el.parentElement).toBe(getLiveRegion());
  });
});
