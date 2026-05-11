/**
 * LineChartComponent
 * Reusable line chart component for displaying trends over time.
 * Supports custom colors, axis labels, and theme-aware styling.
 */

import {
  LineChart as RechartsLineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { formatDate, formatNumber } from '../../utils/formatters';
import { useDashboardStore } from '../../stores/dashboardStore';

interface LineChartComponentProps {
  data: { date: string; value: number }[];
  color?: string;
  yAxisFormatter?: (value: number) => string;
  xAxisLabel?: string;
  yAxisLabel?: string;
}

export function LineChartComponent({ data, color = '#3B82F6', yAxisFormatter = formatNumber, xAxisLabel, yAxisLabel }: LineChartComponentProps) {
  const { theme } = useDashboardStore();
  const isDark = theme === 'dark';
  const labelColor = isDark ? '#9CA3AF' : '#6B7280';

  const formattedData = data.map((d) => ({
    ...d,
    formattedDate: formatDate(d.date),
  }));

  return (
    <ResponsiveContainer width="100%" height={250}>
      <RechartsLineChart data={formattedData} margin={{ top: 5, right: 20, left: 0, bottom: xAxisLabel ? 25 : 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#374151' : '#E5E7EB'} />
        <XAxis
          dataKey="formattedDate"
          tick={{ fill: labelColor, fontSize: 12 }}
          tickLine={{ stroke: isDark ? '#374151' : '#E5E7EB' }}
          axisLine={{ stroke: isDark ? '#374151' : '#E5E7EB' }}
          label={xAxisLabel ? { value: xAxisLabel, position: 'insideBottom', offset: -5, fill: labelColor, fontSize: 12 } : undefined}
        />
        <YAxis
          tick={{ fill: labelColor, fontSize: 12 }}
          tickFormatter={yAxisFormatter}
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
        <Line
          type="monotone"
          dataKey="value"
          stroke={color}
          strokeWidth={2}
          dot={false}
          activeDot={{ r: 4, fill: color }}
        />
      </RechartsLineChart>
    </ResponsiveContainer>
  );
}