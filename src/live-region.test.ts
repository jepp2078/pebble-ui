import { afterEach, describe, expect, it } from 'vitest';
import { announce, liveRegion } from './live-region';
import { Toast } from './toast';

afterEach(() => {
  document.body.innerHTML = '';
});

describe('live region', () => {
  it('is a polite status region', () => {
    const region = liveRegion();
    expect(region.getAttribute('role')).toBe('status');
    expect(region.getAttribute('aria-live')).toBe('polite');
    expect(region.getAttribute('aria-atomic')).toBe('true');
  });

  it('is created once and reused', () => {
    expect(liveRegion()).toBe(liveRegion());
    expect(document.querySelectorAll('.pebble-live')).toHaveLength(1);
  });

  it('holds the announced message', () => {
    announce('Saved');
    expect(liveRegion().textContent).toBe('Saved');
  });

  it('announces a toast message when it is shown', () => {
    new Toast({ message: 'Upload complete' }).show();
    expect(liveRegion().textContent).toBe('Upload complete');
  });
});
