import { describe, expect, it } from 'vitest';
import { formatCents } from './money.ts';

// Intl separa el símbolo con un espacio duro: se normaliza para comparar.
const plain = (s: string) => s.replace(/\s/g, ' ');

describe('formatCents', () => {
  it('muestra centavos como pesos argentinos', () => {
    expect(plain(formatCents(125000))).toBe('$ 1.250,00');
    expect(plain(formatCents(-50))).toBe('-$ 0,50');
  });

  it('rechaza montos que no son enteros', () => {
    expect(() => formatCents(10.5)).toThrow(RangeError);
  });
});
