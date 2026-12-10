import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';
import { useLibraryView } from '@/features/library/view-store';

const initialLibraryView = useLibraryView.getState();

afterEach(() => {
  cleanup();
  localStorage.clear();
  document.documentElement.classList.remove('dark');
  useLibraryView.setState(initialLibraryView, true);
});
