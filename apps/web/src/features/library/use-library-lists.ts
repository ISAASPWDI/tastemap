import { useMemo } from 'react';
import { useLibraryQuery } from './queries';
import { filterEntries, primaryCity, splitLibrary } from './selectors';
import { useLibraryView } from './view-store';

export function useLibraryLists() {
  const { data: entries = [], isPending } = useLibraryQuery();
  const tab = useLibraryView((s) => s.tab);
  const cuisine = useLibraryView((s) => s.cuisine);
  const search = useLibraryView((s) => s.search);

  return useMemo(() => {
    const lists = splitLibrary(entries);
    const current = lists[tab];
    return {
      isPending,
      lists,
      current,
      visible: filterEntries(current, { cuisine, search }),
      city: primaryCity(entries),
      total: entries.length,
    };
  }, [entries, isPending, tab, cuisine, search]);
}
