export type InvestmentCategory =
  | "pension_migdal"
  | "provident_fund_analyst"
  | "money_market_kesem"
  | "study_fund_fnx"
  | "personal_psagot"
  | "personal_excelence";

export interface InvestmentEntry {
  id: string;
  category: InvestmentCategory;
  date: string; // "YYYY-MM-DD"
  amount: number; // Total portfolio value at that date (ILS)
  contribution: number; // Amount deposited that period
  note?: string;
  createdAt: string;
  updatedAt: string;
}

export type EntryFormData = Omit<InvestmentEntry, "id" | "createdAt" | "updatedAt">;
