import type { InvestmentCategory } from "../types/investment";

export const CATEGORY_CONFIG: Record<
  InvestmentCategory,
  { label: string; company: string; color: string; shortLabel: string; logo: string }
> = {
  pension_migdal: {
    label: "Pension — Migdal",
    company: "Migdal",
    shortLabel: "Pension",
    color: "#3b82f6",
    logo: "/logos/migdal.png",
  },
  provident_fund_analyst: {
    label: "Provident Fund — Analyst",
    company: "Analyst",
    shortLabel: "Provident",
    color: "#10b981",
    logo: "/logos/analyst.png",
  },
  money_market_kesem: {
    label: "Money Market Fund — Kesem",
    company: "Kesem",
    shortLabel: "Money Market",
    color: "#f59e0b",
    logo: "/logos/leumi.png",
  },
  study_fund_fnx: {
    label: "Study Fund — Fnx",
    company: "Fnx",
    shortLabel: "Study Fund",
    color: "#ec4899",
    logo: "/logos/fnx.png",
  },
  personal_psagot: {
    label: "Personal Investment — Psagot Trade",
    company: "Psagot Trade",
    shortLabel: "Psagot",
    color: "#8b5cf6",
    logo: "/logos/psagot.png",
  },
  personal_excelence: {
    label: "Personal Investment — Excelence Trade",
    company: "Excelence Trade",
    shortLabel: "Excelence",
    color: "#f97316",
    logo: "/logos/excelence.png",
  },
};

export const CATEGORIES: InvestmentCategory[] = [
  "pension_migdal",
  "provident_fund_analyst",
  "money_market_kesem",
  "study_fund_fnx",
  "personal_psagot",
  "personal_excelence",
];

export const TOTAL_COLOR = "#1e293b"; // slate-800
