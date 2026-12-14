import { afterEach, describe, expect, it } from 'vitest';
import { announce, getLiveRegion } from './live-region';
import { Toast } from './toast';

afterEach(() => {
  document.body.innerHTML = '';
});

// announce() fills the region on the next frame; wait for that frame.
const nextFrame = () => new Promise<number>((resolve) => requestAnimationFrame(resolve));

describe('live region', () => {
  it('is a polite, atomic status region', () => {
    const region = getLiveRegion();
    expect(region.getAttribute('role')).toBe('status');
    expect(region.getAttribute('aria-live')).toBe('polite');
    expect(region.getAttribute('aria-atomic')).toBe('true');
  });

  it('is shared rather than duplicated', () => {
    getLiveRegion();
    getLiveRegion();
    expect(document.querySelectorAll('.pebble-live-region')).toHaveLength(1);
  });

  it('announces a message on the next frame', async () => {
    announce('Saved');
    const region = getLiveRegion();
    expect(region.textContent).toBe('');
    await nextFrame();
    expect(region.textContent).toBe('Saved');
  });

  it('announces a toast when it is shown', async () => {
    new Toast({ message: 'Copied' }).show();
    await nextFrame();
    expect(getLiveRegion().textContent).toBe('Copied');
  });
});
