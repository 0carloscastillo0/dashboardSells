/**
 * MetricsService
 * Service for loading and filtering metrics data from the local JSON file.
 * Provides functions to get datasets and filter days by date range.
 */

import { MetricsData, Dataset, DatasetKey, DayData } from '../types/metrics';
import metrics from '../../metrics.json';

let cachedData: MetricsData | null = null;

export async function loadMetricsData(): Promise<MetricsData> {
  if (cachedData) return cachedData;
  cachedData = metrics as MetricsData;
  return cachedData;
}

export function getDataset(data: MetricsData, key: DatasetKey): Dataset {
  return data[key];
}

export function getDaysInRange(dataset: Dataset, range: '7d' | '30d' | '90d' | '365d'): DayData[] {
  const daysMap: Record<string, number> = {
    '7d': 7,
    '30d': 30,
    '90d': 90,
    '365d': 365,
  };
  const numDays = daysMap[range];
  return dataset.days.slice(-numDays);
}

export function getAvailableDatasets(): DatasetKey[] {
  return ['A', 'B', 'C', 'D'];
}