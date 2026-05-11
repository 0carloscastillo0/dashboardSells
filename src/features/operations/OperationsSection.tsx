/**
 * OperationsSection (Section 3)
 * Displays operational efficiency metrics: Avg Response Time, Avg Deal Cycle, Stale Deals.
 * Includes area charts showing trends for response time and deal cycle.
 */

import { KPICard } from '../../components/shared/KPICard';
import { AreaChartComponent } from '../../components/charts/AreaChartComponent';
import type { DayData, Dataset } from '../../types/metrics';
import { calculateKPI, getChartDataForMetric } from '../../utils/calculations';

interface OperationsSectionProps {
  currentDays: DayData[];
  previousDays: DayData[];
  dataset: Dataset;
}

export function OperationsSection({ currentDays, previousDays, dataset }: OperationsSectionProps) {
  const responseTimeKPI = calculateKPI(currentDays, previousDays, 'avg_response_time_min', 'average');
  const dealCycleKPI = calculateKPI(currentDays, previousDays, 'avg_deal_cycle_days', 'average');
  const staleDealsKPI = calculateKPI(currentDays, previousDays, 'stale_deals', 'last');

  const responseTimeData = getChartDataForMetric(currentDays, 'avg_response_time_min');
  const dealCycleData = getChartDataForMetric(currentDays, 'avg_deal_cycle_days');

  const responseMetric = dataset.metadata.metrics.find((m) => m.key === 'avg_response_time_min');
  const cycleMetric = dataset.metadata.metrics.find((m) => m.key === 'avg_deal_cycle_days');
  const staleMetric = dataset.metadata.metrics.find((m) => m.key === 'stale_deals');

  return (
    <section className="mb-8">
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">3. Operational Efficiency</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <KPICard label={responseMetric?.label ?? 'Avg Response Time'} unit="min" kpi={responseTimeKPI} direction={responseMetric?.direction ?? 'lower_is_better'} />
        <KPICard label={cycleMetric?.label ?? 'Avg Deal Cycle'} unit="days" kpi={dealCycleKPI} direction={cycleMetric?.direction ?? 'lower_is_better'} />
        <KPICard label={staleMetric?.label ?? 'Stale Deals'} unit="deals" kpi={staleDealsKPI} direction={staleMetric?.direction ?? 'lower_is_better'} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
          <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">Response Time Trend</h3>
          <AreaChartComponent data={responseTimeData} color="#F59E0B" xAxisLabel="Date" yAxisLabel="Minutes (min)" />
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
          <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">Deal Cycle Trend</h3>
          <AreaChartComponent data={dealCycleData} color="#8B5CF6" xAxisLabel="Date" yAxisLabel="Days" />
        </div>
      </div>
    </section>
  );
}