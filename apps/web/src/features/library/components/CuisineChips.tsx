import clsx from 'clsx';
import { useLibraryView } from '../view-store';

export function CuisineChips({ cuisines }: { cuisines: string[] }) {
  const active = useLibraryView((s) => s.cuisine);
  const setCuisine = useLibraryView((s) => s.setCuisine);

  if (cuisines.length === 0) return null;

  const options: { label: string; value: string | null }[] = [
    { label: 'All', value: null },
    ...cuisines.map((c) => ({ label: c, value: c })),
  ];

  return (
    <div role="group" aria-label="Filter by cuisine" className="flex flex-wrap gap-2">
      {options.map(({ label, value }) => (
        <button
          key={label}
          type="button"
          aria-pressed={active === value}
          onClick={() => setCuisine(value)}
          className={clsx(
            'rounded-full border px-3 py-1 text-xs font-medium transition',
            active === value
              ? 'border-brand bg-brand text-brand-ink'
              : 'border-line text-ink-soft hover:border-ink-faint hover:text-ink',
          )}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
