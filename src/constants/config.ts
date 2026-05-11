/**
 * Configuration Constants
 * Global configuration values for the dashboard:
 * - DATASET_LABELS: Display labels for datasets
 * - DATE_RANGE_LABELS: Display labels for date range options
 * - CHART_COLORS: Color palette for charts and theming
 * - METRIC_THRESHOLDS: Warning/danger thresholds for metrics
 */

import { Theme, DateRange } from '../types/dashboard';
import { DatasetKey } from '../types/metrics';

export const DATASET_LABELS: Record<DatasetKey, string> = {
  A: 'Dataset A',
  B: 'Dataset B',
  C: 'Dataset C',
  D: 'Dataset D',
};

export const DATE_RANGE_LABELS: Record<DateRange, string> = {
  '7d': 'Last 7 days',
  '30d': 'Last 30 days',
  '90d': 'Last 90 days',
  '365d': 'Last 365 days',
};

export const CHART_COLORS = {
  primary: '#3B82F6',
  secondary: '#8B5CF6',
  success: '#10B981',
  danger: '#EF4444',
  warning: '#F59E0B',
  neutral: '#6B7280',
  light: {
    background: '#FFFFFF',
    text: '#1F2937',
    muted: '#6B7280',
    border: '#E5E7EB',
  },
  dark: {
    background: '#1F2937',
    text: '#F9FAFB',
    muted: '#9CA3AF',
    border: '#374151',
  },
};

export const METRIC_THRESHOLDS = {
  stale_deals: { warning: 80, danger: 100 },
  avg_response_time_min: { warning: 40, danger: 60 },
  avg_deal_cycle_days: { warning: 45, danger: 60 },
  support_tickets_opened: { warning: 15, danger: 25 },
  support_avg_resolution_hours: { warning: 8, danger: 12 },
  win_rate: { warning: 20, danger: 10 },
};