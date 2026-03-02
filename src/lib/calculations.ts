import type { InvestmentCategory, InvestmentEntry } from "../types/investment";
import { CATEGORIES } from "./constants";

export function getLatestValueByCategory(
  entries: InvestmentEntry[]
): Record<InvestmentCategory, number> {
  const result = {} as Record<InvestmentCategory, number>;
  for (const cat of CATEGORIES) {
    const catEntries = entries
      .filter((e) => e.category === cat)
      .sort((a, b) => b.date.localeCompare(a.date));
    result[cat] = catEntries.length > 0 ? catEntries[0].amount : 0;
  }
  return result;
}

export function getTotalValue(entries: InvestmentEntry[]): number {
  const latest = getLatestValueByCategory(entries);
  return Object.values(latest).reduce((sum, v) => sum + v, 0);
}

export function getTotalContributions(entries: InvestmentEntry[]): number {
  return entries.reduce((sum, e) => sum + e.contribution, 0);
}

export function getNetGrowth(entries: InvestmentEntry[]): number {
  return getTotalValue(entries) - getTotalContributions(entries);
}

export function getGrowthPercent(entries: InvestmentEntry[]): number {
  const contributions = getTotalContributions(entries);
  if (contributions === 0) return 0;
  return ((getTotalValue(entries) - contributions) / contributions) * 100;
}

export interface TimeSeriesPoint {
  date: string;
  total: number;
  [key: string]: string | number;
}

export function buildTimeSeries(entries: InvestmentEntry[]): TimeSeriesPoint[] {
  const dates = [...new Set(entries.map((e) => e.date))].sort();

  const latestValue: Record<InvestmentCategory, number> = {} as Record<InvestmentCategory, number>;
  for (const cat of CATEGORIES) {
    latestValue[cat] = 0;
  }

  return dates.map((date) => {
    for (const cat of CATEGORIES) {
      const entry = entries
        .filter((e) => e.category === cat && e.date === date)
        .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))[0];
      if (entry) {
        latestValue[cat] = entry.amount;
      }
    }

    const point: TimeSeriesPoint = {
      date,
      total: CATEGORIES.reduce((sum, cat) => sum + latestValue[cat], 0),
    };
    for (const cat of CATEGORIES) {
      point[cat] = latestValue[cat];
    }
    return point;
  });
}

export interface AllocationSlice {
  category: InvestmentCategory;
  value: number;
  percent: number;
}

export function getAllocation(entries: InvestmentEntry[]): AllocationSlice[] {
  const latest = getLatestValueByCategory(entries);
  const total = Object.values(latest).reduce((s, v) => s + v, 0);
  return CATEGORIES.map((cat) => ({
    category: cat,
    value: latest[cat],
    percent: total > 0 ? (latest[cat] / total) * 100 : 0,
  }));
}

export interface CategoryTimeSeriesPoint {
  date: string;
  value: number;
  contribution: number;
  cumulativeContributions: number;
}

export function buildCategoryTimeSeries(
  entries: InvestmentEntry[],
  category: InvestmentCategory
): CategoryTimeSeriesPoint[] {
  const catEntries = entries
    .filter((e) => e.category === category)
    .sort((a, b) => a.date.localeCompare(b.date));

  let cumulative = 0;
  return catEntries.map((e) => {
    cumulative += e.contribution;
    return {
      date: e.date,
      value: e.amount,
      contribution: e.contribution,
      cumulativeContributions: cumulative,
    };
  });
}
