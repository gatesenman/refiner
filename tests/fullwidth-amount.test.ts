import { describe, it, expect } from 'bun:test';
import { parseAmount } from '../src/core/numbers';

describe('parseAmount fullwidth digits', () => {
  it('reads fullwidth amounts with 元', () => {
    expect(parseAmount('约 ４，５００ 元', '元')).toBe(4500);
  });
});
