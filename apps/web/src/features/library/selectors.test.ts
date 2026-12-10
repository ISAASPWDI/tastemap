import { describe, expect, it } from 'vitest';
import { buildDemoLibrary } from './demo-data';
import { cuisinesOf, filterEntries, primaryCity, splitLibrary } from './selectors';

let seq = 0;
const library = buildDemoLibrary(() => `id-${seq++}`, new Date('2026-01-01T00:00:00Z'));
const names = (items: ReturnType<typeof splitLibrary>['ranked']) => items.map(({ entry }) => entry.place.name);

describe('selectores de la biblioteca', () => {
  it('separa probados y por probar, y numera solo los probados', () => {
    const { ranked, want } = splitLibrary([...library].reverse());
    expect(names(ranked)).toEqual(['Brat', 'Tayyabs', 'St. JOHN', 'Padella', 'BAO', 'Dishoom', 'Xu']);
    expect(ranked.map((r) => r.rank)).toEqual([1, 2, 3, 4, 5, 6, 7]);
    expect(want.every((w) => w.rank === null)).toBe(true);
    expect(want).toHaveLength(4);
  });

  it('lista las cocinas sin repetir y en orden alfabético', () => {
    expect(cuisinesOf(splitLibrary(library).want)).toEqual(['Indian', 'Italian', 'Thai']);
  });

  it('combina filtro de cocina y búsqueda normalizada', () => {
    const { ranked } = splitLibrary(library);
    expect(names(filterEntries(ranked, { cuisine: 'Taiwanese', search: '' }))).toEqual(['BAO', 'Xu']);
    expect(names(filterEntries(ranked, { cuisine: 'Taiwanese', search: ' china ' }))).toEqual(['Xu']);
    expect(names(filterEntries(ranked, { cuisine: null, search: 'COVENT' }))).toEqual(['Dishoom']);
  });

  it('elige la ciudad más frecuente', () => {
    expect(primaryCity(library)).toBe('London');
    expect(primaryCity([])).toBeNull();
  });
});
