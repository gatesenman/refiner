import { describe, it, expect } from 'bun:test';
import { fillNumbers } from '../src/core/numbers';
import type { ArtNode, TypeManifest } from '../src/core/types';

describe('fillNumbers without a unit in the label', () => {
  it('fills from “key: number” text as the module documents', () => {
    const m = {
      id: 't',
      name: 't',
      stages: [{ id: 's', name: 's' }],
      output: 'tree',
      nodeSchema: { props: [{ key: 'count', label: '数量', type: 'number' }] },
    } as unknown as TypeManifest;
    const root: ArtNode = { id: 'n', title: '项', content: '数量: 12' };
    const r = fillNumbers(root, m);
    expect(r.filled).toBe(1);
    expect(r.root.props?.count).toBe(12);
  });
});
