import { useMemo } from "react";
import { useParams, Navigate } from "react-router-dom";
import { useInvestments } from "../hooks/useInvestments";
import type { InvestmentCategory } from "../types/investment";
import { CATEGORY_CONFIG, CATEGORIES } from "../lib/constants";
import { buildCategoryTimeSeries } from "../lib/calculations";
import { formatCurrency, formatPercent } from "../lib/formatters";
import CategoryLineChart from "../components/charts/CategoryLineChart";
import SummaryCard from "../components/cards/SummaryCard";
import {
  CurrencyDollarIcon,
  ArrowDownTrayIcon,
  ArrowTrendingUpIcon,
} from "@heroicons/react/24/solid";

export default function CategoryPage() {
  const { categoryId } = useParams<{ categoryId: string }>();
  const { entries } = useInvestments();

  const category = categoryId as InvestmentCategory;
  if (!CATEGORIES.includes(category)) {
    return <Navigate to="/" replace />;
  }

  const config = CATEGORY_CONFIG[category];
  const catEntries = useMemo(
    () => entries.filter((e) => e.category === category),
    [entries, category]
  );
  const timeSeries = useMemo(
    () => buildCategoryTimeSeries(entries, category),
    [entries, category]
  );

  const latestValue =
    catEntries.length > 0
      ? [...catEntries].sort((a, b) => b.date.localeCompare(a.date))[0].amount
      : 0;
  const totalContributions = catEntries.reduce((s, e) => s + e.contribution, 0);
  const netGrowth = latestValue - totalContributions;
  const growthPercent =
    totalContributions > 0
      ? ((latestValue - totalContributions) / totalContributions) * 100
      : 0;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <img src={config.logo} alt={config.company} className="h-8 w-8 object-contain" />
        <h1 className="text-2xl font-bold text-gray-900">{config.label}</h1>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <SummaryCard
          title="Current Value"
          value={formatCurrency(latestValue)}
          icon={CurrencyDollarIcon}
          color={config.color}
        />
        <SummaryCard
          title="Total Contributions"
          value={formatCurrency(totalContributions)}
          icon={ArrowDownTrayIcon}
          color="#3b82f6"
        />
        <SummaryCard
          title="Net Growth"
          value={formatCurrency(netGrowth)}
          subtitle={formatPercent(growthPercent)}
          icon={ArrowTrendingUpIcon}
          color={netGrowth >= 0 ? "#10b981" : "#ef4444"}
        />
      </div>
      <CategoryLineChart data={timeSeries} category={category} />
    </div>
  );
}
