/**
 * AreaChartComponent
 * Reusable area chart component for displaying operational metrics over time.
 * Uses gradient fill and supports custom axis labels and theme-aware styling.
 */

import {
  AreaChart as RechartsAreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { formatDate, formatNumber } from '../../utils/formatters';
import { useDashboardStore } from '../../stores/dashboardStore';

interface AreaChartComponentProps {
  data: { date: string; value: number }[];
  color?: string;
  yAxisFormatter?: (value: number) => string;
  xAxisLabel?: string;
  yAxisLabel?: string;
}

export function AreaChartComponent({ data, color = '#10B981', yAxisFormatter = formatNumber, xAxisLabel, yAxisLabel }: AreaChartComponentProps) {
  const { theme } = useDashboardStore();
  const isDark = theme === 'dark';
  const labelColor = isDark ? '#9CA3AF' : '#6B7280';

  const formattedData = data.map((d) => ({
    ...d,
    formattedDate: formatDate(d.date),
  }));

  return (
    <ResponsiveContainer width="100%" height={250}>
      <RechartsAreaChart data={formattedData} margin={{ top: 5, right: 20, left: 0, bottom: xAxisLabel ? 25 : 5 }}>
        <defs>
          <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={color} stopOpacity={0.3} />
            <stop offset="95%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>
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
        <Area
          type="monotone"
          dataKey="value"
          stroke={color}
          strokeWidth={2}
          fill="url(#colorGradient)"
        />
      </RechartsAreaChart>
    </ResponsiveContainer>
  );
}