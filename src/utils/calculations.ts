/**
 * Calculations Utility
 * Provides calculation functions for KPI metrics:
 * - calculateKPI: Calculates current/previous values with change percentage
 * - calculateWinRate: Calculates win rate percentage
 * - calculateConversionRate: Calculates conversion between funnel stages
 * - getFunnelData: Aggregates funnel metrics for the selected period
 * - getChartDataForMetric: Prepares data for chart rendering
 */

import type { DayData, DailyMetrics } from '../types/metrics';
import type { DateRange, KPIData } from '../types/dashboard';

export type CalculationType = 'sum' | 'average' | 'last';

export function getDaysForRange(range: DateRange): number {
  const map: Record<DateRange, number> = {
    '7d': 7,
    '30d': 30,
    '90d': 90,
    '365d': 365,
  };
  return map[range];
}

export function filterDaysByRange(days: DayData[], range: DateRange): DayData[] {
  const numDays = getDaysForRange(range);
  return days.slice(-numDays);
}

export function calculateKPI(
  currentDays: DayData[],
  previousDays: DayData[],
  metricKey: keyof DailyMetrics,
  calculationType: CalculationType = 'average'
): KPIData {
  let current: number;
  let previous: number;

  // Calcular según el tipo
  if (calculationType === 'sum') {
    current = currentDays.reduce((acc, day) => acc + (day.metrics[metricKey] ?? 0), 0);
    previous = previousDays.reduce((acc, day) => acc + (day.metrics[metricKey] ?? 0), 0);
  } else if (calculationType === 'last') {
    // Último valor del período
    current = currentDays.length > 0 ? currentDays[currentDays.length - 1].metrics[metricKey] ?? 0 : 0;
    previous = previousDays.length > 0 ? previousDays[previousDays.length - 1].metrics[metricKey] ?? 0 : 0;
  } else {
    // Promedio (default)
    const currentSum = currentDays.reduce((acc, day) => acc + (day.metrics[metricKey] ?? 0), 0);
    const previousSum = previousDays.reduce((acc, day) => acc + (day.metrics[metricKey] ?? 0), 0);
    current = currentSum / currentDays.length;
    previous = previousSum / previousDays.length;
  }

  const change = current - previous;
  const changePercent = previous === 0 ? 0 : (change / Math.abs(previous)) * 100;

  let direction: 'up' | 'down' | 'neutral' = 'neutral';
  if (change > 0.01) direction = 'up';
  if (change < -0.01) direction = 'down';

  return {
    current: Math.round(current * 100) / 100,
    previous: Math.round(previous * 100) / 100,
    change: Math.round(change * 100) / 100,
    changePercent: Math.round(changePercent * 10) / 10,
    direction,
  };
}

export function calculateWinRate(days: DayData[]): number {
  const totalWon = days.reduce((acc, day) => acc + day.metrics.deals_won, 0);
  const totalLost = days.reduce((acc, day) => acc + day.metrics.deals_lost, 0);
  const total = totalWon + totalLost;
  return total === 0 ? 0 : Math.round((totalWon / total) * 1000) / 10;
}

export function calculateConversionRate(fromValue: number, toValue: number): number {
  if (fromValue === 0) return 0;
  return Math.round((toValue / fromValue) * 1000) / 10;
}

export function detectAnomalies(days: DayData[], metricKey: keyof DailyMetrics, threshold: number = 2): DayData[] {
  const values = days.map((d) => d.metrics[metricKey]);
  const mean = values.reduce((a, b) => a + b, 0) / values.length;
  const stdDev = Math.sqrt(values.reduce((acc, v) => acc + Math.pow(v - mean, 2), 0) / values.length);

  return days.filter((day) => {
    const value = day.metrics[metricKey];
    const zScore = Math.abs((value - mean) / stdDev);
    return zScore > threshold;
  });
}

export function getChartDataForMetric(days: DayData[], metricKey: keyof DailyMetrics): { date: string; value: number }[] {
  return days.map((day) => ({
    date: day.date,
    value: day.metrics[metricKey] ?? 0,
  }));
}

export function getFunnelData(days: DayData[]): { stage: string; value: number; conversion: number }[] {
  const traffic = days.reduce((acc, d) => acc + d.metrics.traffic, 0);
  const leads = days.reduce((acc, d) => acc + d.metrics.leads_created, 0);
  const qualified = days.reduce((acc, d) => acc + d.metrics.leads_qualified, 0);
  const deals = days.reduce((acc, d) => acc + d.metrics.deals_created, 0);
  const won = days.reduce((acc, d) => acc + d.metrics.deals_won, 0);

  const calcConversion = (value: number) => traffic > 0 ? Math.round((value / traffic) * 1000) / 10 : 0;

  return [
    { stage: 'Traffic', value: traffic, conversion: 100 },
    { stage: 'Leads', value: leads, conversion: calcConversion(leads) },
    { stage: 'Qualified', value: qualified, conversion: calcConversion(qualified) },
    { stage: 'Deals', value: deals, conversion: calcConversion(deals) },
    { stage: 'Won', value: won, conversion: calcConversion(won) },
  ];
}