import { create } from 'zustand';

interface Tab {
  id: string;
  url: string;
  title: string;
}

interface TabState {
  tabs: Tab[];
  activeTab: string | null;
  addTab: (url: string) => void;
  removeTab: (id: string) => void;
  setActiveTab: (id: string) => void;
  updateTabTitle: (id: string, title: string) => void;
}

export const useTabStore = create<TabState>((set) => ({
  tabs: [{ id: '1', url: 'https://www.google.com', title: 'Google' }],
  activeTab: '1',
  addTab: (url) =>
    set((state) => ({
      tabs: [...state.tabs, { id: Date.now().toString(), url, title: 'New Tab' }],
    })),
  removeTab: (id) =>
    set((state) => ({
      tabs: state.tabs.filter((tab) => tab.id !== id),
    })),
  setActiveTab: (id) => set({ activeTab: id }),
  updateTabTitle: (id, title) =>
    set((state) => ({
      tabs: state.tabs.map((tab) =>
        tab.id === id ? { ...tab, title } : tab
      ),
    })),
}));
