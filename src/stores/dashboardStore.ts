/**
 * DashboardStore (Zustand)
 * Global state management for the dashboard. Manages:
 * - Selected dataset (A, B, C, D)
 * - Date range (7d, 30d, 90d, 365d)
 * - Theme (light/dark)
 * - Loading and error states
 * Persists user preferences to localStorage.
 */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { DashboardState, Theme, DateRange, DatasetKey } from '../types/dashboard';

interface DashboardStore extends DashboardState {
  setSelectedDataset: (dataset: DatasetKey) => void;
  setDateRange: (range: DateRange) => void;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useDashboardStore = create<DashboardStore>()(
  persist(
    (set) => ({
      selectedDataset: 'A',
      dateRange: '30d',
      theme: 'light',
      isLoading: false,
      error: null,

      setSelectedDataset: (dataset) => set({ selectedDataset: dataset }),
      setDateRange: (range) => set({ dateRange: range }),
      toggleTheme: () => set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' })),
      setTheme: (theme) => set({ theme }),
      setLoading: (isLoading) => set({ isLoading }),
      setError: (error) => set({ error }),
    }),
    {
      name: 'dashboard-storage',
      partialize: (state) => ({
        selectedDataset: state.selectedDataset,
        dateRange: state.dateRange,
        theme: state.theme,
      }),
    }
  )
);