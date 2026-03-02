import { v4 as uuidv4 } from "uuid";
import type { InvestmentEntry, EntryFormData } from "../types/investment";

const STORAGE_KEY = "investment-dashboard-entries";

function readFromStorage(): InvestmentEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function writeToStorage(entries: InvestmentEntry[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}

export function getEntries(): InvestmentEntry[] {
  return readFromStorage();
}

export function addEntry(data: EntryFormData): InvestmentEntry {
  const entries = readFromStorage();
  const now = new Date().toISOString();
  const entry: InvestmentEntry = {
    ...data,
    id: uuidv4(),
    createdAt: now,
    updatedAt: now,
  };
  entries.push(entry);
  writeToStorage(entries);
  return entry;
}

export function updateEntry(
  id: string,
  data: Partial<EntryFormData>
): InvestmentEntry | null {
  const entries = readFromStorage();
  const index = entries.findIndex((e) => e.id === id);
  if (index === -1) return null;
  entries[index] = {
    ...entries[index],
    ...data,
    updatedAt: new Date().toISOString(),
  };
  writeToStorage(entries);
  return entries[index];
}

export function deleteEntry(id: string): boolean {
  const entries = readFromStorage();
  const filtered = entries.filter((e) => e.id !== id);
  if (filtered.length === entries.length) return false;
  writeToStorage(filtered);
  return true;
}
