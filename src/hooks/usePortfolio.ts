import { useMemo } from "react";
import type { InvestmentEntry } from "../types/investment";
import {
  getTotalValue,
  getTotalContributions,
  getNetGrowth,
  getGrowthPercent,
  buildTimeSeries,
  getAllocation,
} from "../lib/calculations";

export function usePortfolio(entries: InvestmentEntry[]) {
  const totalValue = useMemo(() => getTotalValue(entries), [entries]);
  const totalContributions = useMemo(() => getTotalContributions(entries), [entries]);
  const netGrowth = useMemo(() => getNetGrowth(entries), [entries]);
  const growthPercent = useMemo(() => getGrowthPercent(entries), [entries]);
  const timeSeries = useMemo(() => buildTimeSeries(entries), [entries]);
  const allocation = useMemo(() => getAllocation(entries), [entries]);

  return {
    totalValue,
    totalContributions,
    netGrowth,
    growthPercent,
    timeSeries,
    allocation,
  };
}
