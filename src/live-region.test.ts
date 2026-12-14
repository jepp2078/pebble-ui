import { afterEach, describe, expect, it } from 'vitest';
import { announce } from './live-region';
import { Toast } from './toast';

afterEach(() => {
  document.body.innerHTML = '';
});

describe('announce', () => {
  it('writes into a polite live region', () => {
    announce('Saved');
    const region = document.querySelector('[aria-live]');
    expect(region?.getAttribute('aria-live')).toBe('polite');
    expect(region?.getAttribute('role')).toBe('status');
    expect(region?.textContent).toBe('Saved');
  });

  it('reuses one region', () => {
    announce('One');
    announce('Two');
    const regions = document.querySelectorAll('[aria-live]');
    expect(regions).toHaveLength(1);
    expect(regions[0].textContent).toBe('Two');
  });

  it('announces toasts when shown', () => {
    new Toast({ message: 'Copied' }).show();
    expect(document.querySelector('[aria-live]')?.textContent).toBe('Copied');
  });
});
