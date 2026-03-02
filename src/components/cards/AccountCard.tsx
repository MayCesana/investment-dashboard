import { Link } from "react-router-dom";
import type { InvestmentCategory } from "../../types/investment";
import { CATEGORY_CONFIG } from "../../lib/constants";
import { formatCurrency, formatPercent } from "../../lib/formatters";

interface AccountCardProps {
  category: InvestmentCategory;
  currentValue: number;
  totalContributions: number;
}

export default function AccountCard({
  category,
  currentValue,
  totalContributions,
}: AccountCardProps) {
  const config = CATEGORY_CONFIG[category];
  const growth = totalContributions > 0
    ? ((currentValue - totalContributions) / totalContributions) * 100
    : 0;
  const isPositive = growth >= 0;

  return (
    <Link
      to={`/category/${category}`}
      className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 flex items-center gap-4 hover:shadow-md hover:border-gray-300 transition-all group"
    >
      <img
        src={config.logo}
        alt={config.company}
        className="h-10 w-10 object-contain rounded-lg shrink-0"
      />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-500 truncate">{config.shortLabel}</p>
        <p className="text-lg font-bold text-gray-900">{formatCurrency(currentValue)}</p>
      </div>
      {totalContributions > 0 && (
        <span
          className={`text-sm font-semibold px-2 py-0.5 rounded-full ${
            isPositive
              ? "bg-emerald-50 text-emerald-600"
              : "bg-red-50 text-red-600"
          }`}
        >
          {formatPercent(growth)}
        </span>
      )}
    </Link>
  );
}
