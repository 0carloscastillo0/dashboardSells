/**
 * Dashboard Types
 * Type definitions for dashboard UI state:
 * - Theme: Light/dark mode
 * - DateRange: Period selection (7d, 30d, 90d, 365d)
 * - DashboardState: Main state interface
 * - KPIData: KPI calculation result structure
 * - ChartDataPoint: Chart data point structure
 */

import type { DatasetKey } from './metrics';

export type Theme = 'light' | 'dark';

export type DateRange = '7d' | '30d' | '90d' | '365d';

export interface DashboardState {
  selectedDataset: DatasetKey;
  dateRange: DateRange;
  theme: Theme;
  isLoading: boolean;
  error: string | null;
}

export interface ChartDataPoint {
  date: string;
  value: number;
  label?: string;
}

export type { DatasetKey };

export interface KPIData {
  current: number;
  previous: number;
  change: number;
  changePercent: number;
  direction: 'up' | 'down' | 'neutral';
}