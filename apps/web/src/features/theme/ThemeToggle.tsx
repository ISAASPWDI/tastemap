import { Moon, Sun } from 'lucide-react';
import { useEffect } from 'react';
import { IconButton } from '@/components/ui/IconButton';
import { applyTheme, useThemeStore } from './theme-store';

export function ThemeToggle() {
  const theme = useThemeStore((s) => s.theme);
  const toggle = useThemeStore((s) => s.toggle);

  useEffect(() => applyTheme(theme), [theme]);

  const isDark = theme === 'dark';
  return (
    <IconButton label={isDark ? 'Switch to light mode' : 'Switch to dark mode'} onClick={toggle}>
      {isDark ? <Sun size={16} /> : <Moon size={16} />}
    </IconButton>
  );
}
