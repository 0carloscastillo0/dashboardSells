/**
 * FunnelChartComponent
 * Displays conversion funnel with stages (Traffic → Leads → Qualified → Deals → Won).
 * Shows cumulative values and conversion percentages from the initial traffic.
 */

interface FunnelChartComponentProps {
  data: { stage: string; value: number; conversion: number }[];
}

export function FunnelChartComponent({ data }: FunnelChartComponentProps) {
  const maxValue = Math.max(...data.map((d) => d.value));

  return (
    <div className="flex flex-col gap-2">
      {data.map((item, index) => {
        const widthPercent = (item.value / maxValue) * 100;
        const colors = ['bg-blue-500', 'bg-blue-400', 'bg-blue-300', 'bg-blue-200', 'bg-blue-100'];
        
        return (
          <div key={item.stage} className="flex items-center gap-3">
            <span className="w-24 text-sm text-gray-600 dark:text-gray-400 text-right">{item.stage}</span>
            <div className="flex-1 h-8 bg-gray-100 dark:bg-gray-700 rounded-md overflow-hidden">
              <div
                className={`h-full ${colors[index]} transition-all duration-500`}
                style={{ width: `${widthPercent}%` }}
              />
            </div>
            <span className="w-28 text-sm text-gray-500 dark:text-gray-400 text-right">
              {item.value.toLocaleString()} ({item.conversion.toFixed(1)}%)
            </span>
          </div>
        );
      })}
    </div>
  );
}