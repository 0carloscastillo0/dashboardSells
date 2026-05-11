/**
 * BarChartComponent
 * Reusable bar chart component for comparing two values (won vs lost deals).
 * Displays bars side by side with legend and supports axis labels.
 */

import {
  BarChart as RechartsBarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { formatNumber } from '../../utils/formatters';
import { useDashboardStore } from '../../stores/dashboardStore';

interface BarChartComponentProps {
  data: { name: string; won: number; lost: number }[];
  xAxisLabel?: string;
  yAxisLabel?: string;
}

export function BarChartComponent({ data, xAxisLabel, yAxisLabel }: BarChartComponentProps) {
  const { theme } = useDashboardStore();
  const isDark = theme === 'dark';
  const labelColor = isDark ? '#9CA3AF' : '#6B7280';

  return (
    <ResponsiveContainer width="100%" height={250}>
      <RechartsBarChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: xAxisLabel ? 25 : 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#374151' : '#E5E7EB'} />
        <XAxis
          dataKey="name"
          tick={{ fill: labelColor, fontSize: 12 }}
          tickLine={{ stroke: isDark ? '#374151' : '#E5E7EB' }}
          axisLine={{ stroke: isDark ? '#374151' : '#E5E7EB' }}
          label={xAxisLabel ? { value: xAxisLabel, position: 'insideBottom', offset: -5, fill: labelColor, fontSize: 12 } : undefined}
        />
        <YAxis
          tick={{ fill: labelColor, fontSize: 12 }}
          tickFormatter={formatNumber}
          tickLine={{ stroke: isDark ? '#374151' : '#E5E7EB' }}
          axisLine={{ stroke: isDark ? '#374151' : '#E5E7EB' }}
          label={yAxisLabel ? { value: yAxisLabel, angle: -90, position: 'insideLeft', fill: labelColor, fontSize: 12 } : undefined}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
            border: `1px solid ${isDark ? '#374151' : '#E5E7EB'}`,
            borderRadius: '8px',
            color: isDark ? '#F9FAFB' : '#1F2937',
          }}
          labelStyle={{ color: isDark ? '#9CA3AF' : '#6B7280' }}
        />
        <Legend wrapperStyle={{ color: isDark ? '#9CA3AF' : '#6B7280' }} />
        <Bar dataKey="won" name="Won" fill="#10B981" radius={[4, 4, 0, 0]} />
        <Bar dataKey="lost" name="Lost" fill="#EF4444" radius={[4, 4, 0, 0]} />
      </RechartsBarChart>
    </ResponsiveContainer>
  );
}