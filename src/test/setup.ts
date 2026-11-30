import '@testing-library/jest-dom/vitest';
import { afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';

// Vitest runs with globals disabled, so @testing-library/react's automatic
// cleanup (which relies on a global `afterEach`) does not kick in. Register it
// explicitly so each test starts from a clean DOM.
afterEach(() => {
  cleanup();
});

// jsdom does not implement IntersectionObserver, which the Navbar uses to track
// the active section while scrolling. Provide a no-op stand-in for tests.
class IntersectionObserverMock {
  readonly root = null;
  readonly rootMargin = '';
  readonly thresholds: ReadonlyArray<number> = [];

  observe(): void {}
  unobserve(): void {}
  disconnect(): void {}
  takeRecords(): IntersectionObserverEntry[] {
    return [];
  }
}

globalThis.IntersectionObserver =
  IntersectionObserverMock as unknown as typeof IntersectionObserver;
