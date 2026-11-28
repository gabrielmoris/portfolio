import { describe, expect, it } from 'vitest';
import { closeTab, openTab, parseStoredTabs } from '@/features/ide/tabs';

describe('openTab', () => {
  it('appends a new tab at the end', () => {
    expect(openTab(['/'], '/about')).toEqual(['/', '/about']);
  });

  it('does not duplicate an open tab', () => {
    const tabs = ['/', '/about'];
    expect(openTab(tabs, '/')).toBe(tabs);
  });
});

describe('closeTab', () => {
  const tabs = ['/', '/about', '/skills'];

  it('closing a background tab keeps the current page', () => {
    expect(closeTab(tabs, '/skills', '/about')).toEqual({
      tabs: ['/', '/about'],
      next: null,
    });
  });

  it('closing the active tab moves to its left neighbour', () => {
    expect(closeTab(tabs, '/about', '/about')).toEqual({
      tabs: ['/', '/skills'],
      next: '/',
    });
  });

  it('closing the first active tab moves to its right neighbour', () => {
    expect(closeTab(tabs, '/', '/')).toEqual({
      tabs: ['/about', '/skills'],
      next: '/about',
    });
  });

  it('closing the last tab goes back to the README', () => {
    expect(closeTab(['/about'], '/about', '/about')).toEqual({
      tabs: [],
      next: '/',
    });
  });

  it('ignores a tab that is not open', () => {
    expect(closeTab(tabs, '/education', '/')).toEqual({ tabs, next: null });
  });
});

describe('parseStoredTabs', () => {
  const known = new Set(['/', '/about', '/projects/refhub']);

  it('keeps only known pages, in order', () => {
    const raw = JSON.stringify(['/about', '/projects/gone', '/']);
    expect(parseStoredTabs(raw, known)).toEqual(['/about', '/']);
  });

  it.each([null, '', 'not json', '{"a":1}', '[1,2]'])(
    'returns no tabs for invalid storage (%s)',
    (raw) => {
      expect(parseStoredTabs(raw, known)).toEqual([]);
    }
  );
});
