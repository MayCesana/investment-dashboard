import {
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Area,
  ComposedChart,
} from "recharts";
import type { InvestmentCategory } from "../../types/investment";
import type { CategoryTimeSeriesPoint } from "../../lib/calculations";
import { CATEGORY_CONFIG } from "../../lib/constants";
import { formatCurrency, formatDateShort } from "../../lib/formatters";

interface CategoryLineChartProps {
  data: CategoryTimeSeriesPoint[];
  category: InvestmentCategory;
}

export default function CategoryLineChart({ data, category }: CategoryLineChartProps) {
  const config = CATEGORY_CONFIG[category];

  if (data.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
        <p className="text-gray-500">No data for {config.label} yet.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">
        {config.label} — Value vs. Contributions
      </h2>
      <ResponsiveContainer width="100%" height={350}>
        <ComposedChart data={data} margin={{ top: 5, right: 20, bottom: 5, left: 10 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis
            dataKey="date"
            tickFormatter={formatDateShort}
            tick={{ fontSize: 12 }}
            stroke="#9ca3af"
          />
          <YAxis
            tickFormatter={(v) => formatCurrency(v)}
            tick={{ fontSize: 12 }}
            stroke="#9ca3af"
            width={90}
          />
          <Tooltip
            formatter={(value: number | undefined, name?: string) => {
              const labels: Record<string, string> = {
                value: "Portfolio Value",
                cumulativeContributions: "Total Contributed",
              };
              return [formatCurrency(value ?? 0), labels[name ?? ""] || name];
            }}
            labelFormatter={(label) => formatDateShort(String(label))}
          />
          <Legend
            formatter={(value: string) => {
              const labels: Record<string, string> = {
                value: "Portfolio Value",
                cumulativeContributions: "Total Contributed",
              };
              return labels[value] || value;
            }}
          />
          <Area
            type="monotone"
            dataKey="cumulativeContributions"
            fill={`${config.color}20`}
            stroke={config.color}
            strokeWidth={1.5}
            strokeDasharray="5 5"
          />
          <Line
            type="monotone"
            dataKey="value"
            stroke={config.color}
            strokeWidth={2.5}
            dot={{ r: 3, fill: config.color }}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
