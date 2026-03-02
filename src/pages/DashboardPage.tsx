import { useMemo } from "react";
import { useInvestments } from "../hooks/useInvestments";
import { usePortfolio } from "../hooks/usePortfolio";
import { getLatestValueByCategory } from "../lib/calculations";
import { formatCurrency, formatPercent } from "../lib/formatters";
import { CATEGORIES, CATEGORY_CONFIG } from "../lib/constants";
import type { InvestmentEntry } from "../types/investment";
import {
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
} from "@heroicons/react/24/solid";
import AccountCard from "../components/cards/AccountCard";
import PortfolioLineChart from "../components/charts/PortfolioLineChart";
import AllocationPieChart from "../components/charts/AllocationPieChart";

export default function DashboardPage() {
  const { entries } = useInvestments();
  const { totalValue, totalContributions, netGrowth, growthPercent, timeSeries, allocation } =
    usePortfolio(entries);

  const latestByCategory = useMemo(() => getLatestValueByCategory(entries), [entries]);

  const contributionsByCategory = useMemo(() => {
    const result: Record<string, number> = {};
    for (const cat of CATEGORIES) {
      result[cat] = entries
        .filter((e: InvestmentEntry) => e.category === cat)
        .reduce((sum: number, e: InvestmentEntry) => sum + e.contribution, 0);
    }
    return result;
  }, [entries]);

  const isPositive = netGrowth >= 0;

  return (
    <div className="space-y-6">
      {/* Hero summary */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-gray-500">Total Portfolio Value</p>
            <p className="text-4xl font-bold text-gray-900 mt-1">{formatCurrency(totalValue)}</p>
            <div className="flex items-center gap-3 mt-2">
              <span
                className={`inline-flex items-center gap-1 text-sm font-semibold px-2.5 py-1 rounded-full ${
                  isPositive
                    ? "bg-emerald-50 text-emerald-600"
                    : "bg-red-50 text-red-600"
                }`}
              >
                {isPositive ? (
                  <ArrowTrendingUpIcon className="h-4 w-4" />
                ) : (
                  <ArrowTrendingDownIcon className="h-4 w-4" />
                )}
                {formatPercent(growthPercent)}
              </span>
              <span className="text-sm text-gray-500">
                {formatCurrency(netGrowth)} net growth
              </span>
            </div>
          </div>
          <div className="flex gap-6 text-sm">
            <div>
              <p className="text-gray-500">Contributions</p>
              <p className="font-semibold text-gray-900">{formatCurrency(totalContributions)}</p>
            </div>
            <div>
              <p className="text-gray-500">Accounts</p>
              <p className="font-semibold text-gray-900">
                {CATEGORIES.filter((c) => latestByCategory[c] > 0).length} active
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Account cards grid */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-3">Accounts</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {CATEGORIES.map((cat) => (
            <AccountCard
              key={cat}
              category={cat}
              currentValue={latestByCategory[cat]}
              totalContributions={contributionsByCategory[cat]}
            />
          ))}
        </div>
      </div>

      {/* Charts */}
      <PortfolioLineChart data={timeSeries} />

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-2">
          <AllocationPieChart data={allocation} />
        </div>
        <div className="lg:col-span-3">
          <AccountBreakdownTable
            entries={entries}
            latestByCategory={latestByCategory}
            contributionsByCategory={contributionsByCategory}
          />
        </div>
      </div>
    </div>
  );
}

function AccountBreakdownTable({
  entries,
  latestByCategory,
  contributionsByCategory,
}: {
  entries: InvestmentEntry[];
  latestByCategory: Record<string, number>;
  contributionsByCategory: Record<string, number>;
}) {
  const totalValue = CATEGORIES.reduce((s, c) => s + (latestByCategory[c] || 0), 0);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 h-full">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Account Breakdown</h2>
      {entries.length === 0 ? (
        <p className="text-gray-500 text-sm">No data yet.</p>
      ) : (
        <div className="space-y-3">
          {CATEGORIES.filter((c) => latestByCategory[c] > 0).map((cat) => {
            const config = CATEGORY_CONFIG[cat];
            const value = latestByCategory[cat];
            const contrib = contributionsByCategory[cat];
            const growth = contrib > 0
              ? ((value - contrib) / contrib) * 100
              : 0;
            const pct = totalValue > 0 ? (value / totalValue) * 100 : 0;

            return (
              <div key={cat} className="flex items-center gap-3">
                <img
                  src={config.logo}
                  alt={config.company}
                  className="h-8 w-8 object-contain rounded shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700">{config.shortLabel}</span>
                    <span className="text-sm font-semibold text-gray-900">
                      {formatCurrency(value)}
                    </span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2">
                    <div
                      className="h-2 rounded-full transition-all"
                      style={{ width: `${pct}%`, backgroundColor: config.color }}
                    />
                  </div>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-xs text-gray-400">{pct.toFixed(1)}% of portfolio</span>
                    <span
                      className={`text-xs font-medium ${
                        growth >= 0 ? "text-emerald-500" : "text-red-500"
                      }`}
                    >
                      {formatPercent(growth)}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
