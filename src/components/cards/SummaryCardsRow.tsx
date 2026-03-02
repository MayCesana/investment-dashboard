import {
  CurrencyDollarIcon,
  ArrowTrendingUpIcon,
  ArrowDownTrayIcon,
  ChartBarIcon,
} from "@heroicons/react/24/solid";
import SummaryCard from "./SummaryCard";
import { formatCurrency, formatPercent } from "../../lib/formatters";

interface SummaryCardsRowProps {
  totalValue: number;
  totalContributions: number;
  netGrowth: number;
  growthPercent: number;
}

export default function SummaryCardsRow({
  totalValue,
  totalContributions,
  netGrowth,
  growthPercent,
}: SummaryCardsRowProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <SummaryCard
        title="Total Value"
        value={formatCurrency(totalValue)}
        icon={CurrencyDollarIcon}
        color="#8b5cf6"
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
      <SummaryCard
        title="Growth Rate"
        value={formatPercent(growthPercent)}
        icon={ChartBarIcon}
        color={growthPercent >= 0 ? "#10b981" : "#ef4444"}
      />
    </div>
  );
}
