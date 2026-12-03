import { describe, it, expect } from 'bun:test';
import { costOf, addUsage, checkBudget, fmtCost } from '../src/core/cost';

describe('cost guards', () => {
  it('does not produce a negative or NaN cost from bad usage', () => {
    expect(costOf({ input: -1000000, output: 0 }, 'deepseek-chat')).toBe(0);
    expect(costOf({ input: Number.NaN, output: 0 }, 'deepseek-chat')).toBeNull();
    expect(fmtCost(Number.NaN)).toBe('¥0');
  });

  it('does not let negative usage shrink the running total', () => {
    const t = addUsage(undefined, { input: 1_000_000, output: 0 }, 2);
    const next = addUsage(t, { input: -1_000_000, output: 0 }, costOf({ input: -1_000_000, output: 0 }, 'deepseek-chat'));
    expect(next.cost).toBe(2);
    expect(checkBudget({ perWork: 2 }, 1, next.cost)).not.toBeNull();
  });
});
