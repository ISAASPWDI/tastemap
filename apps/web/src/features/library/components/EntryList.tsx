import type { LibraryTab } from '../view-store';
import type { RankedEntry } from '../selectors';
import { EmptyState } from './EmptyState';
import { EntryCard } from './EntryCard';

const EMPTY_LIST: Record<LibraryTab, { title: string; description: string }> = {
  ranked: {
    title: 'No ranked places yet',
    description: 'Add a place you’ve eaten at and rank it head-to-head against your favourites.',
  },
  want: {
    title: 'Nothing on your list yet',
    description: 'Save places you want to try and they’ll show up here and on the map.',
  },
};

const NO_MATCHES = {
  title: 'No matches',
  description: 'Try another cuisine or a different search.',
};

interface EntryListProps {
  tab: LibraryTab;
  items: RankedEntry[];
  hasEntries: boolean;
}

export function EntryList({ tab, items, hasEntries }: EntryListProps) {
  if (items.length === 0) return <EmptyState {...(hasEntries ? NO_MATCHES : EMPTY_LIST[tab])} />;

  return (
    <ol aria-label={tab === 'ranked' ? 'Ranked places' : 'Places to try'} className="space-y-2.5">
      {items.map((item) => (
        <EntryCard key={item.entry.id} item={item} />
      ))}
    </ol>
  );
}
