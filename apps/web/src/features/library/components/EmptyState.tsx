import { UtensilsCrossed } from 'lucide-react';

export function EmptyState({ title, description }: { title: string; description: string }) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-3 px-8 py-12 text-center">
      <span className="grid size-12 place-items-center rounded-full bg-brand-soft text-brand">
        <UtensilsCrossed size={20} />
      </span>
      <p className="font-serif text-lg font-semibold">{title}</p>
      <p className="max-w-xs text-sm text-ink-soft">{description}</p>
    </div>
  );
}
