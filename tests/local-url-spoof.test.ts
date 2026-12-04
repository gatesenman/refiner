import { describe, it, expect } from 'bun:test';
import { isLocalUrl, validateTextConfig } from '../src/core/errors';

describe('isLocalUrl host checks', () => {
  it('rejects suffix and userinfo spoofs that look local', () => {
    expect(isLocalUrl('http://localhost.evil.com/v1')).toBe(false);
    expect(isLocalUrl('http://127.0.0.1.evil.com/v1')).toBe(false);
    expect(isLocalUrl('https://127.0.0.1@evil.com/v1')).toBe(false);
    expect(isLocalUrl('http://10.example.com/v1')).toBe(false);
  });

  it('still accepts real loopback and private hosts', () => {
    expect(isLocalUrl('http://localhost:11434/v1')).toBe(true);
    expect(isLocalUrl('http://127.0.0.1:9/v1')).toBe(true);
    expect(isLocalUrl('http://192.168.1.8:8000/v1')).toBe(true);
  });
});

describe('validateTextConfig requires a key for spoofed hosts', () => {
  it('does not treat localhost.evil.com as a local no-key endpoint', () => {
    const err = validateTextConfig({ baseUrl: 'http://localhost.evil.com/v1', apiKey: '', model: 'qwen' });
    expect(err?.kind).toBe('nokey');
  });
});
