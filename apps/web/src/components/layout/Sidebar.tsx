import clsx from 'clsx';
import { UtensilsCrossed } from 'lucide-react';
import { useState } from 'react';

type Tab = 'ranked' | 'want';

const TABS: { id: Tab; label: string }[] = [
  { id: 'ranked', label: 'Ranked' },
  { id: 'want', label: 'Want to try' },
];

/** Panel lateral. La lista, los contadores y los chips de cocina llegan en la sección 2. */
export function Sidebar() {
  const [tab, setTab] = useState<Tab>('ranked');

  return (
    <aside className="flex min-h-0 flex-col border-line bg-surface lg:border-r">
      <div className="px-5 pt-6 sm:px-7">
        <div className="flex items-center gap-3 text-xs text-ink-soft">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1 font-medium text-ink">
            <span className="size-1.5 rounded-full bg-brand" aria-hidden />
            London
          </span>
          <span>0 places · 0 ranked</span>
        </div>

        <h1 className="mt-4 font-serif text-3xl font-bold tracking-tight sm:text-4xl">Your top tables</h1>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-ink-soft">
          Ranked head-to-head, so your #3 really is better than your #4 — no five-star mush.
        </p>

        <div role="tablist" aria-label="Lists" className="mt-5 flex gap-6 border-b border-line">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={tab === t.id}
              aria-controls="sidebar-panel"
              onClick={() => setTab(t.id)}
              className={clsx(
                '-mb-px border-b-2 pb-2.5 text-sm font-medium transition',
                tab === t.id ? 'border-brand text-ink' : 'border-transparent text-ink-soft hover:text-ink',
              )}
            >
              {t.label} <span className="ml-1 text-ink-faint">0</span>
            </button>
          ))}
        </div>
      </div>

      <div
        id="sidebar-panel"
        role="tabpanel"
        aria-labelledby={`tab-${tab}`}
        className="flex flex-1 flex-col items-center justify-center gap-3 px-8 py-12 text-center"
      >
        <span className="grid size-12 place-items-center rounded-full bg-brand-soft text-brand">
          <UtensilsCrossed size={20} />
        </span>
        <p className="font-serif text-lg font-semibold">
          {tab === 'ranked' ? 'No ranked places yet' : 'Nothing on your list yet'}
        </p>
        <p className="max-w-xs text-sm text-ink-soft">
          {tab === 'ranked'
            ? 'Add a place you’ve eaten at and rank it head-to-head against your favourites.'
            : 'Save places you want to try and they’ll show up here and on the map.'}
        </p>
      </div>
    </aside>
  );
}
