import { compareRankKeys, normalizeQuery, type LibraryEntry } from '@tastemap/shared';

export interface RankedEntry {
  entry: LibraryEntry;
  rank: number | null;
}

export interface LibraryLists {
  ranked: RankedEntry[];
  want: RankedEntry[];
}

export interface EntryFilter {
  cuisine: string | null;
  search: string;
}

export function splitLibrary(entries: readonly LibraryEntry[]): LibraryLists {
  const ranked = entries
    .filter((e): e is LibraryEntry & { rankKey: string } => e.status === 'BEEN' && e.rankKey !== null)
    .sort((a, b) => compareRankKeys(a.rankKey, b.rankKey))
    .map((entry, i) => ({ entry, rank: i + 1 }));

  const want = entries
    .filter((e) => e.status === 'WANT_TO_TRY')
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .map((entry) => ({ entry, rank: null }));

  return { ranked, want };
}

export function cuisinesOf(items: readonly RankedEntry[]): string[] {
  const cuisines = new Set(items.flatMap(({ entry }) => (entry.place.cuisine ? [entry.place.cuisine] : [])));
  return [...cuisines].sort((a, b) => a.localeCompare(b));
}

function matchesSearch(entry: LibraryEntry, normalizedSearch: string): boolean {
  if (!normalizedSearch) return true;
  const { name, cuisine, neighbourhood } = entry.place;
  return [name, cuisine, neighbourhood].some((field) => field && normalizeQuery(field).includes(normalizedSearch));
}

export function filterEntries(items: readonly RankedEntry[], { cuisine, search }: EntryFilter): RankedEntry[] {
  const normalizedSearch = normalizeQuery(search);
  return items.filter(
    ({ entry }) => (!cuisine || entry.place.cuisine === cuisine) && matchesSearch(entry, normalizedSearch),
  );
}

export function primaryCity(entries: readonly LibraryEntry[]): string | null {
  const counts = new Map<string, number>();
  for (const { place } of entries) {
    if (place.city) counts.set(place.city, (counts.get(place.city) ?? 0) + 1);
  }
  return [...counts].sort((a, b) => b[1] - a[1])[0]?.[0] ?? null;
}
