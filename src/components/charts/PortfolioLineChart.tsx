import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import type { TimeSeriesPoint } from "../../lib/calculations";
import { CATEGORY_CONFIG, CATEGORIES, TOTAL_COLOR } from "../../lib/constants";
import { formatCurrency, formatDateShort } from "../../lib/formatters";

interface PortfolioLineChartProps {
  data: TimeSeriesPoint[];
}

export default function PortfolioLineChart({ data }: PortfolioLineChartProps) {
  if (data.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
        <p className="text-gray-500">Add entries to see portfolio performance over time.</p>
      </div>
    );
  }

  const labelMap: Record<string, string> = { total: "Total" };
  for (const cat of CATEGORIES) {
    labelMap[cat] = CATEGORY_CONFIG[cat].label;
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-1">Portfolio Performance</h2>
      <p className="text-sm text-gray-400 mb-4">All accounts over time</p>

      {/* Custom legend with logos */}
      <div className="flex flex-wrap gap-4 mb-4">
        <div className="flex items-center gap-1.5">
          <span
            className="w-4 h-0.5 rounded-full"
            style={{ backgroundColor: TOTAL_COLOR }}
          />
          <span className="text-xs font-medium text-gray-600">Total</span>
        </div>
        {CATEGORIES.map((cat) => (
          <div key={cat} className="flex items-center gap-1.5">
            <img
              src={CATEGORY_CONFIG[cat].logo}
              alt=""
              className="h-4 w-4 object-contain rounded-sm"
            />
            <span
              className="w-3 h-0.5 rounded-full"
              style={{ backgroundColor: CATEGORY_CONFIG[cat].color }}
            />
            <span className="text-xs font-medium text-gray-600">
              {CATEGORY_CONFIG[cat].shortLabel}
            </span>
          </div>
        ))}
      </div>

      <ResponsiveContainer width="100%" height={350}>
        <LineChart data={data} margin={{ top: 5, right: 20, bottom: 5, left: 10 }}>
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
            contentStyle={{
              borderRadius: "0.75rem",
              border: "1px solid #e5e7eb",
              boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
            }}
            formatter={(value: number | undefined, name?: string) => [
              formatCurrency(value ?? 0),
              labelMap[name ?? ""] || name,
            ]}
            labelFormatter={(label) => formatDateShort(String(label))}
          />
          <Line
            type="monotone"
            dataKey="total"
            stroke={TOTAL_COLOR}
            strokeWidth={2.5}
            dot={false}
          />
          {CATEGORIES.map((cat) => (
            <Line
              key={cat}
              type="monotone"
              dataKey={cat}
              stroke={CATEGORY_CONFIG[cat].color}
              strokeWidth={1.5}
              dot={false}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
