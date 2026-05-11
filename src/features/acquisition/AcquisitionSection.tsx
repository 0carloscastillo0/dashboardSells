/**
 * AcquisitionSection (Section 1)
 * Displays acquisition and funnel metrics: Traffic, Leads Created, Leads Qualified, Deals Created, Deals Won.
 * Includes traffic trend line chart and conversion funnel visualization.
 */

import { KPICard } from '../../components/shared/KPICard';
import { LineChartComponent } from '../../components/charts/LineChartComponent';
import { FunnelChartComponent } from '../../components/charts/FunnelChartComponent';
import type { DayData, Dataset } from '../../types/metrics';
import { calculateKPI, getChartDataForMetric, getFunnelData } from '../../utils/calculations';

interface AcquisitionSectionProps {
  currentDays: DayData[];
  previousDays: DayData[];
  dataset: Dataset;
}

export function AcquisitionSection({ currentDays, previousDays, dataset }: AcquisitionSectionProps) {
  // Calculate KPIs for acquisition metrics
  const trafficKPI = calculateKPI(currentDays, previousDays, 'traffic', 'sum');
  const leadsCreatedKPI = calculateKPI(currentDays, previousDays, 'leads_created', 'sum');
  const leadsQualifiedKPI = calculateKPI(currentDays, previousDays, 'leads_qualified', 'sum');
  const dealsCreatedKPI = calculateKPI(currentDays, previousDays, 'deals_created', 'sum');
  const dealsWonKPI = calculateKPI(currentDays, previousDays, 'deals_won', 'sum');

  const trafficData = getChartDataForMetric(currentDays, 'traffic');
  const funnelData = getFunnelData(currentDays);

  const trafficMetric = dataset.metadata.metrics.find((m) => m.key === 'traffic');
  const leadsMetric = dataset.metadata.metrics.find((m) => m.key === 'leads_created');
  const qualifiedMetric = dataset.metadata.metrics.find((m) => m.key === 'leads_qualified');
  const dealsMetric = dataset.metadata.metrics.find((m) => m.key === 'deals_created');
  const wonMetric = dataset.metadata.metrics.find((m) => m.key === 'deals_won');

  return (
    <section className="mb-8">
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">1. Acquisition & Funnel</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
        <KPICard label={trafficMetric?.label ?? 'Traffic'} unit="visits" kpi={trafficKPI} direction={trafficMetric?.direction ?? 'higher_is_better'} />
        <KPICard label={leadsMetric?.label ?? 'Leads Created'} unit="leads" kpi={leadsCreatedKPI} direction={leadsMetric?.direction ?? 'higher_is_better'} />
        <KPICard label={qualifiedMetric?.label ?? 'Leads Qualified'} unit="leads" kpi={leadsQualifiedKPI} direction={qualifiedMetric?.direction ?? 'higher_is_better'} />
        <KPICard label={dealsMetric?.label ?? 'Deals Created'} unit="deals" kpi={dealsCreatedKPI} direction={dealsMetric?.direction ?? 'higher_is_better'} />
        <KPICard label={wonMetric?.label ?? 'Deals Won'} unit="deals" kpi={dealsWonKPI} direction={wonMetric?.direction ?? 'higher_is_better'} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
          <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">Traffic Trend</h3>
          <LineChartComponent data={trafficData} color="#3B82F6" xAxisLabel="Date" yAxisLabel="Visits" />
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
          <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">Conversion Funnel</h3>
          <FunnelChartComponent data={funnelData} />
        </div>
      </div>
    </section>
  );
}