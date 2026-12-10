import { CuisineChips } from '@/features/library/components/CuisineChips';
import { EntryList } from '@/features/library/components/EntryList';
import { LIBRARY_PANEL_ID, LibraryTabs } from '@/features/library/components/LibraryTabs';
import { cuisinesOf } from '@/features/library/selectors';
import { useLibraryLists } from '@/features/library/use-library-lists';
import { useLibraryView } from '@/features/library/view-store';

export function Sidebar() {
  const tab = useLibraryView((s) => s.tab);
  const { isPending, lists, current, visible, city, total } = useLibraryLists();

  return (
    <aside className="flex min-h-0 flex-col border-line bg-surface lg:border-r">
      <div className="px-5 pt-6 sm:px-7">
        <div className="flex items-center gap-3 text-xs text-ink-soft">
          {city && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1 font-medium text-ink">
              <span className="size-1.5 rounded-full bg-brand" aria-hidden />
              {city}
            </span>
          )}
          <span>
            {total} places · {lists.ranked.length} ranked
          </span>
        </div>

        <h1 className="mt-4 font-serif text-3xl font-bold tracking-tight sm:text-4xl">Your top tables</h1>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-ink-soft">
          Ranked head-to-head, so your #3 really is better than your #4 — no five-star mush.
        </p>

        <div className="mt-5">
          <LibraryTabs lists={lists} />
        </div>
      </div>

      <div
        id={LIBRARY_PANEL_ID}
        role="tabpanel"
        aria-labelledby={`tab-${tab}`}
        aria-busy={isPending}
        className="flex flex-1 flex-col gap-4 px-5 py-5 sm:px-7"
      >
        {!isPending && (
          <>
            <CuisineChips cuisines={cuisinesOf(current)} />
            <EntryList tab={tab} items={visible} hasEntries={current.length > 0} />
          </>
        )}
      </div>
    </aside>
  );
}
