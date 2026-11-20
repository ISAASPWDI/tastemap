import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { ThemeToggle } from './ThemeToggle';
import { useThemeStore } from './theme-store';

describe('ThemeToggle', () => {
  beforeEach(() => act(() => useThemeStore.setState({ theme: 'light' })));

  it('alterna la clase dark en <html> y persiste la elección', async () => {
    render(<ThemeToggle />);
    expect(document.documentElement).not.toHaveClass('dark');

    await userEvent.click(screen.getByRole('button', { name: 'Switch to dark mode' }));
    expect(document.documentElement).toHaveClass('dark');
    expect(JSON.parse(localStorage.getItem('tastemap-theme')!).state.theme).toBe('dark');

    await userEvent.click(screen.getByRole('button', { name: 'Switch to light mode' }));
    expect(document.documentElement).not.toHaveClass('dark');
  });
});
