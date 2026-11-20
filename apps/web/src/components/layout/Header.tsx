import { Plus, RotateCcw, Search } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { IconButton } from '@/components/ui/IconButton';
import { ThemeToggle } from '@/features/theme/ThemeToggle';

/** Barra superior. Búsqueda (sección 2), deshacer y "Add a place" (sección 4) aún no están conectados. */
export function Header() {
  return (
    <header className="flex h-16 shrink-0 items-center gap-3 border-b border-line bg-surface px-4 sm:px-6">
      <a href="/" className="mr-auto font-serif text-xl font-bold tracking-tight sm:text-2xl">
        Tastemap.
      </a>

      <label className="relative hidden md:block">
        <span className="sr-only">Search your places</span>
        <Search size={15} className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-ink-faint" />
        <input
          type="search"
          placeholder="Search your places"
          disabled
          className="h-9 w-72 rounded-full border border-line bg-muted pr-4 pl-9 text-sm placeholder:text-ink-faint disabled:cursor-not-allowed"
        />
      </label>

      <ThemeToggle />
      <IconButton label="Undo last ranking" disabled>
        <RotateCcw size={16} />
      </IconButton>
      <Button disabled>
        <Plus size={16} />
        <span className="hidden sm:inline">Add a place</span>
      </Button>
    </header>
  );
}
