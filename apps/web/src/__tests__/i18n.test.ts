import { describe, expect, it } from 'vitest';
import { dictionary } from '@/features/i18n/dictionary';

function collectLeaves(obj: unknown, prefix = ''): string[] {
  if (typeof obj === 'string') return [prefix];
  if (Array.isArray(obj)) {
    return obj.flatMap((item, idx) => collectLeaves(item, `${prefix}[${idx}]`));
  }
  if (obj && typeof obj === 'object') {
    return Object.entries(obj).flatMap(([k, v]) =>
      collectLeaves(v, prefix ? `${prefix}.${k}` : k),
    );
  }
  return [];
}

describe('VMI Bilingual EN / TH Dictionary', () => {
  it('has identical key paths between English and Thai translations', () => {
    const enKeys = collectLeaves(dictionary.en).sort();
    const thKeys = collectLeaves(dictionary.th).sort();
    expect(thKeys).toEqual(enKeys);
  });

  it('avoids leftover French brand copy across UI text', () => {
    const serialized = JSON.stringify(dictionary);
    expect(serialized).not.toContain('VALÉRIEN');
    expect(serialized).not.toContain('Maison');
    expect(serialized).not.toContain('Longévité');
  });
});
