import { describe, it, expect } from 'bun:test';
import { checkBaseUrl } from '../src/core/errors';

describe('checkBaseUrl userinfo', () => {
  it('rejects a Base URL that carries userinfo', () => {
    expect(checkBaseUrl('https://evil@api.example.com/v1')).not.toBeNull();
    expect(checkBaseUrl('https://api.deepseek.com/v1')).toBeNull();
  });
});
