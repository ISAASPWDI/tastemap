import { Search } from 'lucide-react';
import { useLibraryView } from '../view-store';

export function LibrarySearch() {
  const search = useLibraryView((s) => s.search);
  const setSearch = useLibraryView((s) => s.setSearch);

  return (
    <label className="relative ml-auto min-w-0 flex-1 md:flex-none">
      <span className="sr-only">Search your places</span>
      <Search size={15} className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-ink-faint" />
      <input
        type="search"
        placeholder="Search your places"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="h-9 w-full rounded-full border border-line bg-muted pr-4 pl-9 text-sm placeholder:text-ink-faint md:w-72"
      />
    </label>
  );
}
