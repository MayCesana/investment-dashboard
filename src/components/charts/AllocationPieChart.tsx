import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import type { AllocationSlice } from "../../lib/calculations";
import { CATEGORY_CONFIG } from "../../lib/constants";
import { formatCurrency } from "../../lib/formatters";

interface AllocationPieChartProps {
  data: AllocationSlice[];
}

export default function AllocationPieChart({ data }: AllocationPieChartProps) {
  const hasData = data.some((d) => d.value > 0);

  if (!hasData) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center h-full flex items-center justify-center">
        <p className="text-gray-500">No allocation data yet.</p>
      </div>
    );
  }

  const chartData = data
    .filter((d) => d.value > 0)
    .map((d) => ({
      name: CATEGORY_CONFIG[d.category].shortLabel,
      logo: CATEGORY_CONFIG[d.category].logo,
      value: d.value,
      color: CATEGORY_CONFIG[d.category].color,
      percent: d.percent,
    }));

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 h-full">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Allocation</h2>
      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            innerRadius={50}
            outerRadius={85}
            paddingAngle={3}
            dataKey="value"
            label={({ percent }) => `${((percent ?? 0) * 100).toFixed(0)}%`}
          >
            {chartData.map((entry, index) => (
              <Cell key={index} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              borderRadius: "0.75rem",
              border: "1px solid #e5e7eb",
              boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
            }}
            formatter={(value: number | undefined) => formatCurrency(value ?? 0)}
          />
        </PieChart>
      </ResponsiveContainer>
      {/* Custom legend with logos */}
      <div className="mt-4 space-y-2">
        {chartData.map((item) => (
          <div key={item.name} className="flex items-center gap-2">
            <img src={item.logo} alt="" className="h-5 w-5 object-contain rounded-sm" />
            <span
              className="w-2.5 h-2.5 rounded-full shrink-0"
              style={{ backgroundColor: item.color }}
            />
            <span className="text-sm text-gray-600 flex-1">{item.name}</span>
            <span className="text-sm font-medium text-gray-900">
              {item.percent.toFixed(1)}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
