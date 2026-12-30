import { describe, expect, it } from 'vitest';

import { formatTitle } from './title.ts';

describe('formatTitle', () => {
  it.each([
    [0, 'React 0.00'],
    [0.5, 'React 0.50'],
    [0.999, 'React 1.00'],
  ])('formats %d with two decimals', (value, expected) => {
    expect(formatTitle(value)).toBe(expected);
  });
});
