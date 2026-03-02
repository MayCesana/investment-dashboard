import { useState, useCallback } from "react";
import type { InvestmentEntry, EntryFormData } from "../types/investment";
import * as store from "../store/investmentStore";

export function useInvestments() {
  const [entries, setEntries] = useState<InvestmentEntry[]>(store.getEntries);

  const refresh = useCallback(() => {
    setEntries(store.getEntries());
  }, []);

  const addEntry = useCallback((data: EntryFormData) => {
    const entry = store.addEntry(data);
    setEntries(store.getEntries());
    return entry;
  }, []);

  const updateEntry = useCallback((id: string, data: Partial<EntryFormData>) => {
    const entry = store.updateEntry(id, data);
    setEntries(store.getEntries());
    return entry;
  }, []);

  const deleteEntry = useCallback((id: string) => {
    const result = store.deleteEntry(id);
    setEntries(store.getEntries());
    return result;
  }, []);

  return { entries, refresh, addEntry, updateEntry, deleteEntry };
}
