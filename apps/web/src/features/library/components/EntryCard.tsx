import clsx from 'clsx';
import { Bookmark } from 'lucide-react';
import type { RankedEntry } from '../selectors';

function priceLabel(level: number | null): string | null {
  return level ? '£'.repeat(level) : null;
}

export function EntryCard({ item }: { item: RankedEntry }) {
  const { entry, rank } = item;
  const { name, cuisine, neighbourhood, priceLevel } = entry.place;
  const details = [cuisine, neighbourhood, priceLabel(priceLevel)].filter(Boolean).join(' · ');

  return (
    <li className="flex items-center gap-4 rounded-2xl border border-line bg-surface px-4 py-3.5">
      <span
        className={clsx(
          'grid size-9 shrink-0 place-items-center rounded-full text-sm font-bold',
          rank === null ? 'bg-highlight text-amber' : 'bg-brand-soft text-brand',
        )}
        aria-label={rank === null ? 'Want to try' : `Rank ${rank}`}
      >
        {rank ?? <Bookmark size={15} />}
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate font-serif text-base font-semibold">{name}</p>
        <p className="truncate text-xs text-ink-soft">{details}</p>
      </div>
      {entry.visitCount > 0 && (
        <span className="shrink-0 text-xs text-ink-faint">
          {entry.visitCount} {entry.visitCount === 1 ? 'visit' : 'visits'}
        </span>
      )}
    </li>
  );
}
