/**
 * Formatters Utility
 * Provides formatting functions for display values:
 * - formatNumber: Formats large numbers (e.g., 1000 -> 1k, 1000000 -> 1M)
 * - formatWithUnit: Formats values with their units
 * - formatDate: Formats date strings to readable format
 * - formatDateRange: Formats date range for display
 * - getTrendColor: Returns CSS color class based on trend direction
 */

export function formatNumber(value: number): string {
  if (value >= 1000000) {
    return `${(value / 1000000).toFixed(1)}M`;
  }
  if (value >= 1000) {
    return `${(value / 1000).toFixed(1)}k`;
  }
  return value.toFixed(0);
}

export function formatDecimal(value: number, decimals: number = 1): string {
  return value.toFixed(decimals);
}

export function formatWithUnit(value: number, unit: string): string {
  if (unit === 'visits' || unit === 'leads' || unit === 'deals' || unit === 'tickets') {
    return formatNumber(value);
  }
  if (unit === 'min') {
    return `${formatDecimal(value, 1)} min`;
  }
  if (unit === 'hours') {
    return `${formatDecimal(value, 1)} h`;
  }
  if (unit === 'days') {
    return `${formatDecimal(value, 1)} days`;
  }
  if (unit === 'percent') {
    return `${formatDecimal(value, 1)}%`;
  }
  return formatDecimal(value);
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export function formatDateRange(startDate: string, endDate: string): string {
  const start = new Date(startDate);
  const end = new Date(endDate);
  return `${start.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - ${end.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`;
}

export function getTrendColor(direction: 'up' | 'down' | 'neutral', metricDirection: 'higher_is_better' | 'lower_is_better'): string {
  if (direction === 'neutral') return 'text-gray-500';
  if (direction === 'up') {
    return metricDirection === 'higher_is_better' ? 'text-green-600' : 'text-red-600';
  }
  return metricDirection === 'higher_is_better' ? 'text-red-600' : 'text-green-600';
}