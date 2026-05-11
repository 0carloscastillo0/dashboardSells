/**
 * Metrics Types
 * Type definitions for metrics data structures:
 * - MetricDirection: Higher/lower is better for trend coloring
 * - MetricDefinition: Metric metadata (label, unit, direction, description)
 * - Dataset: Contains metadata and daily data
 * - DayData: Single day's metrics
 * - DailyMetrics: All metric values for a single day
 * - MetricsData: Complete data structure with all datasets (A, B, C, D)
 */

export type MetricDirection = 'higher_is_better' | 'lower_is_better';

export interface MetricDefinition {
  key: string;
  label: string;
  unit: string;
  direction: MetricDirection;
  description: string;
}

export interface DatasetMetadata {
  start_date: string;
  end_date: string;
  days: number;
  metrics: MetricDefinition[];
}

export interface DailyMetrics {
  traffic: number;
  leads_created: number;
  leads_qualified: number;
  deals_created: number;
  deals_won: number;
  deals_lost: number;
  avg_response_time_min: number;
  avg_deal_cycle_days: number;
  stale_deals: number;
  support_tickets_opened: number;
  support_avg_resolution_hours: number;
}

export interface DayData {
  date: string;
  metrics: DailyMetrics;
}

export interface Dataset {
  metadata: DatasetMetadata;
  days: DayData[];
}

export interface MetricsData {
  A: Dataset;
  B: Dataset;
  C: Dataset;
  D: Dataset;
}

export type DatasetKey = keyof MetricsData;