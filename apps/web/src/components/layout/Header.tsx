import { Plus, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { IconButton } from '@/components/ui/IconButton';
import { LibrarySearch } from '@/features/library/components/LibrarySearch';
import { ThemeToggle } from '@/features/theme/ThemeToggle';

export function Header() {
  return (
    <header className="flex h-16 shrink-0 items-center gap-3 border-b border-line bg-surface px-4 sm:px-6">
      <a href="/" className="shrink-0 font-serif text-xl font-bold tracking-tight sm:text-2xl">
        Tastemap.
      </a>

      <LibrarySearch />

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
