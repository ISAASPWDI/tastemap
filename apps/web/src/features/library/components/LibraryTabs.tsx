import clsx from 'clsx';
import type { LibraryLists } from '../selectors';
import { useLibraryView, type LibraryTab } from '../view-store';

const TABS: { id: LibraryTab; label: string }[] = [
  { id: 'ranked', label: 'Ranked' },
  { id: 'want', label: 'Want to try' },
];

export const LIBRARY_PANEL_ID = 'library-panel';

export function LibraryTabs({ lists }: { lists: LibraryLists }) {
  const tab = useLibraryView((s) => s.tab);
  const setTab = useLibraryView((s) => s.setTab);

  return (
    <div role="tablist" aria-label="Lists" className="flex gap-6 border-b border-line">
      {TABS.map((t) => (
        <button
          key={t.id}
          type="button"
          role="tab"
          id={`tab-${t.id}`}
          aria-selected={tab === t.id}
          aria-controls={LIBRARY_PANEL_ID}
          onClick={() => setTab(t.id)}
          className={clsx(
            '-mb-px border-b-2 pb-2.5 text-sm font-medium transition',
            tab === t.id ? 'border-brand text-ink' : 'border-transparent text-ink-soft hover:text-ink',
          )}
        >
          {t.label} <span className="ml-1 text-ink-faint">{lists[t.id].length}</span>
        </button>
      ))}
    </div>
  );
}
