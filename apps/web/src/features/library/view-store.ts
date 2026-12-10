import { create } from 'zustand';

export type LibraryTab = 'ranked' | 'want';

interface LibraryViewState {
  tab: LibraryTab;
  cuisine: string | null;
  search: string;
  setTab: (tab: LibraryTab) => void;
  setCuisine: (cuisine: string | null) => void;
  setSearch: (search: string) => void;
}

export const useLibraryView = create<LibraryViewState>()((set) => ({
  tab: 'ranked',
  cuisine: null,
  search: '',
  setTab: (tab) => set({ tab, cuisine: null }),
  setCuisine: (cuisine) => set({ cuisine }),
  setSearch: (search) => set({ search }),
}));
