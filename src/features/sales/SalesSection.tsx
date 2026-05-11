/**
 * SalesSection (Section 2)
 * Displays sales performance metrics: Deals Won, Deals Lost, Win Rate.
 * Includes bar chart (won vs lost) and win rate trend line chart.
 */

import { KPICard } from '../../components/shared/KPICard';
import { LineChartComponent } from '../../components/charts/LineChartComponent';
import { BarChartComponent } from '../../components/charts/BarChartComponent';
import type { DayData, Dataset } from '../../types/metrics';
import { calculateKPI, calculateWinRate, getChartDataForMetric } from '../../utils/calculations';

interface SalesSectionProps {
  currentDays: DayData[];
  previousDays: DayData[];
  dataset: Dataset;
}

export function SalesSection({ currentDays, previousDays, dataset }: SalesSectionProps) {
  const dealsWonKPI = calculateKPI(currentDays, previousDays, 'deals_won', 'sum');
  const dealsLostKPI = calculateKPI(currentDays, previousDays, 'deals_lost', 'sum');

  const currentWinRate = calculateWinRate(currentDays);
  const previousWinRate = calculateWinRate(previousDays);
  const winRateChange = currentWinRate - previousWinRate;

  const winRateKPI = {
    current: currentWinRate,
    previous: previousWinRate,
    change: winRateChange,
    changePercent: previousWinRate === 0 ? 0 : (winRateChange / previousWinRate) * 100,
    direction: winRateChange > 0.01 ? 'up' : winRateChange < -0.01 ? 'down' : 'neutral' as 'up' | 'down' | 'neutral',
  };

  const wonData = getChartDataForMetric(currentDays, 'deals_won');
  const lostData = getChartDataForMetric(currentDays, 'deals_lost');

  const combinedData = wonData.map((d, i) => ({
    date: d.date,
    name: d.date.slice(5),
    won: d.value,
    lost: lostData[i]?.value ?? 0,
  }));

  const winRateData = currentDays.map((day) => {
    const won = day.metrics.deals_won;
    const lost = day.metrics.deals_lost;
    const rate = won + lost === 0 ? 0 : (won / (won + lost)) * 100;
    return {
      date: day.date,
      value: Math.round(rate * 10) / 10,
    };
  });

  const wonMetric = dataset.metadata.metrics.find((m) => m.key === 'deals_won');
  const lostMetric = dataset.metadata.metrics.find((m) => m.key === 'deals_lost');

  return (
    <section className="mb-8">
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">2. Sales Performance</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <KPICard label={wonMetric?.label ?? 'Deals Won'} unit="deals" kpi={dealsWonKPI} direction={wonMetric?.direction ?? 'higher_is_better'} />
        <KPICard label={lostMetric?.label ?? 'Deals Lost'} unit="deals" kpi={dealsLostKPI} direction={lostMetric?.direction ?? 'lower_is_better'} />
        <KPICard label="Win Rate" unit="percent" kpi={winRateKPI} direction="higher_is_better" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
          <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">Won vs Lost Deals</h3>
          <BarChartComponent data={combinedData.slice(-14)} xAxisLabel="Date" yAxisLabel="Deals" />
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
          <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">Win Rate Trend</h3>
          <LineChartComponent data={winRateData} color="#10B981" yAxisFormatter={(v) => `${v}%`} xAxisLabel="Date" yAxisLabel="Win Rate (%)" />
        </div>
      </div>
    </section>
  );
}