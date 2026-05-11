/**
 * useMetrics Hook
 * Custom hook for loading and filtering metrics data based on selected dataset and date range.
 * Returns dataset, current period days, previous period days, loading state, and errors.
 */

import { useEffect, useState } from 'react';
import { useDashboardStore } from '../stores/dashboardStore';
import { loadMetricsData, getDataset, getDaysInRange } from '../services/metricsService';
import { MetricsData, Dataset, DayData } from '../types/metrics';

export function useMetrics() {
  const { selectedDataset, dateRange } = useDashboardStore();
  const [data, setData] = useState<MetricsData | null>(null);
  const [dataset, setDataset] = useState<Dataset | null>(null);
  const [currentDays, setCurrentDays] = useState<DayData[]>([]);
  const [previousDays, setPreviousDays] = useState<DayData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        setIsLoading(true);
        const metricsData = await loadMetricsData();
        setData(metricsData);

        const ds = getDataset(metricsData, selectedDataset);
        setDataset(ds);

        const daysInRange = getDaysInRange(ds, dateRange);
        setCurrentDays(daysInRange);

        const rangeMap: Record<string, number> = { '7d': 7, '30d': 30, '90d': 90, '365d': 365 };
        const numDays = rangeMap[dateRange];
        setPreviousDays(ds.days.slice(-numDays * 2, -numDays));
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load data');
      } finally {
        setIsLoading(false);
      }
    }

    fetchData();
  }, [selectedDataset, dateRange]);

  return { data, dataset, currentDays, previousDays, isLoading, error };
}