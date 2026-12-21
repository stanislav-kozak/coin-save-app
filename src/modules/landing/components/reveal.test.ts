import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { REVEAL_SCRIPT } from './reveal';

let callback: (entries: { isIntersecting: boolean; target: Element }[]) => void;
const observed: Element[] = [];
const unobserved: Element[] = [];

beforeEach(() => {
  observed.length = unobserved.length = 0;
  document.documentElement.className = '';
  document.body.innerHTML = '';
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      constructor(cb: typeof callback) {
        callback = cb;
      }
      observe(el: Element) {
        observed.push(el);
      }
      unobserve(el: Element) {
        unobserved.push(el);
      }
    },
  );
});
afterEach(() => vi.unstubAllGlobals());

const run = (reducedMotion: boolean) => {
  vi.stubGlobal('matchMedia', () => ({ matches: reducedMotion }));
  new Function(REVEAL_SCRIPT)();
};
const flush = () => new Promise((r) => setTimeout(r, 0));

it('reveals each element once, the first time it comes into view', async () => {
  run(false);
  expect(document.documentElement).toHaveClass('reveal');
  document.body.innerHTML = '<div data-reveal="up"></div>';
  await flush(); // the MutationObserver picks it up
  const el = document.querySelector('[data-reveal]')!;
  expect(observed).toContain(el);

  callback([{ isIntersecting: false, target: el }]);
  expect(el).not.toHaveAttribute('data-shown');
  callback([{ isIntersecting: true, target: el }]);
  expect(el).toHaveAttribute('data-shown');
  expect(unobserved).toContain(el);
});

it('hides nothing with reduced motion', () => {
  run(true);
  expect(document.documentElement).not.toHaveClass('reveal');
});
