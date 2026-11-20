import clsx from 'clsx';
import type { ButtonHTMLAttributes } from 'react';

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Texto accesible: el botón solo muestra un ícono. */
  label: string;
}

export function IconButton({ label, className, children, ...props }: IconButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={clsx(
        'grid size-9 place-items-center rounded-full border border-line bg-surface text-ink-soft transition',
        'hover:text-ink disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:text-ink-soft',
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
