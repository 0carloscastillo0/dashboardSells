/**
 * KPICard Component
 * Displays a key performance indicator card with label, value, trend icon, and percentage change.
 * Shows background color based on trend direction (green for positive, red for negative).
 */

import { ArrowUp, ArrowDown, Minus } from 'lucide-react';
import type { MetricDirection } from '../../types/metrics';
import type { KPIData } from '../../types/dashboard';
import { formatWithUnit } from '../../utils/formatters';
import { getTrendColor } from '../../utils/formatters';

interface KPICardProps {
  label: string;
  unit: string;
  kpi: KPIData;
  direction: MetricDirection;
  description?: string;
}

function getBackgroundColor(direction: 'up' | 'down' | 'neutral', metricDirection: MetricDirection, changePercent: number): string {
  const isZeroChange = changePercent === 0 || isNaN(changePercent);
  
  if (direction === 'neutral' || isZeroChange) return 'bg-white dark:bg-gray-800';
  
  if (direction === 'up') {
    return metricDirection === 'higher_is_better' 
      ? 'bg-green-50 dark:bg-green-900/20' 
      : 'bg-red-50 dark:bg-red-900/20';
  }
  return metricDirection === 'higher_is_better' 
    ? 'bg-red-50 dark:bg-red-900/20' 
    : 'bg-green-50 dark:bg-green-900/20';
}

export function KPICard({ label, unit, kpi, direction, description }: KPICardProps) {
  const isZeroChange = kpi.changePercent === 0 || isNaN(kpi.changePercent);
  const trendColor = isZeroChange ? 'text-gray-500' : getTrendColor(kpi.direction, direction);
  const backgroundColor = getBackgroundColor(kpi.direction, direction, kpi.changePercent);

  const getTrendIcon = () => {
    if (isZeroChange) return <Minus className="w-4 h-4" />;
    if (kpi.direction === 'up') return <ArrowUp className="w-4 h-4" />;
    if (kpi.direction === 'down') return <ArrowDown className="w-4 h-4" />;
    return <Minus className="w-4 h-4" />;
  };

  const displayPercent = isZeroChange ? '0.0' : Math.abs(kpi.changePercent).toFixed(1);

  return (
    <div className={`${backgroundColor} rounded-lg border border-gray-200 dark:border-gray-700 p-4 shadow-sm`}>
      <div className="flex justify-between items-start">
        <div>
          <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">{label}</div>
          <div className="text-2xl font-semibold text-gray-900 dark:text-white">
            {formatWithUnit(kpi.current, unit)}
          </div>
        </div>
        <div className="flex flex-col items-end text-base">
          <div className={trendColor}>{getTrendIcon()}</div>
          <span className={trendColor}>{displayPercent}%</span>
          <span className="text-gray-400 dark:text-gray-500 text-sm">vs prev</span>
        </div>
      </div>
    </div>
  );
}