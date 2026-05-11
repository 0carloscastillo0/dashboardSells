/**
 * SupportSection (Section 4)
 * Displays customer support health metrics: Support Tickets Opened, Avg Ticket Resolution.
 * Includes line charts showing trends for tickets and resolution time.
 */

import { KPICard } from '../../components/shared/KPICard';
import { LineChartComponent } from '../../components/charts/LineChartComponent';
import type { DayData, Dataset } from '../../types/metrics';
import { calculateKPI, getChartDataForMetric } from '../../utils/calculations';

interface SupportSectionProps {
  currentDays: DayData[];
  previousDays: DayData[];
  dataset: Dataset;
}

export function SupportSection({ currentDays, previousDays, dataset }: SupportSectionProps) {
  // support_tickets_opened → SUMA del período
  const ticketsKPI = calculateKPI(currentDays, previousDays, 'support_tickets_opened', 'sum');
  // support_avg_resolution_hours → PROMEDIO
  const resolutionKPI = calculateKPI(currentDays, previousDays, 'support_avg_resolution_hours', 'average');

  const ticketsData = getChartDataForMetric(currentDays, 'support_tickets_opened');
  const resolutionData = getChartDataForMetric(currentDays, 'support_avg_resolution_hours');

  const ticketsMetric = dataset.metadata.metrics.find((m) => m.key === 'support_tickets_opened');
  const resolutionMetric = dataset.metadata.metrics.find((m) => m.key === 'support_avg_resolution_hours');

  return (
    <section className="mb-8">
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">4. Customer Support Health</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <KPICard label={ticketsMetric?.label ?? 'Support Tickets Opened'} unit="tickets" kpi={ticketsKPI} direction={ticketsMetric?.direction ?? 'lower_is_better'} />
        <KPICard label={resolutionMetric?.label ?? 'Avg Ticket Resolution'} unit="hours" kpi={resolutionKPI} direction={resolutionMetric?.direction ?? 'lower_is_better'} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
          <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">Support Tickets Trend</h3>
          <LineChartComponent data={ticketsData} color="#EF4444" xAxisLabel="Date" yAxisLabel="Tickets" />
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
          <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">Resolution Time Trend</h3>
          <LineChartComponent data={resolutionData} color="#6366F1" yAxisFormatter={(v) => `${v}h`} xAxisLabel="Date" yAxisLabel="Hours (h)" />
        </div>
      </div>
    </section>
  );
}