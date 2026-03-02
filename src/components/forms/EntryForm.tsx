import { useState, useEffect } from "react";
import type { InvestmentCategory, InvestmentEntry, EntryFormData } from "../../types/investment";
import { CATEGORY_CONFIG, CATEGORIES } from "../../lib/constants";

interface EntryFormProps {
  onSubmit: (data: EntryFormData) => void;
  editingEntry?: InvestmentEntry | null;
  onCancelEdit?: () => void;
}

export default function EntryForm({ onSubmit, editingEntry, onCancelEdit }: EntryFormProps) {
  const [category, setCategory] = useState<InvestmentCategory>("pension_migdal");
  const [date, setDate] = useState(() => new Date().toISOString().split("T")[0]);
  const [amount, setAmount] = useState("");
  const [contribution, setContribution] = useState("");
  const [note, setNote] = useState("");

  useEffect(() => {
    if (editingEntry) {
      setCategory(editingEntry.category);
      setDate(editingEntry.date);
      setAmount(String(editingEntry.amount));
      setContribution(String(editingEntry.contribution));
      setNote(editingEntry.note || "");
    }
  }, [editingEntry]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const parsedAmount = parseFloat(amount);
    const parsedContribution = parseFloat(contribution);
    if (isNaN(parsedAmount) || isNaN(parsedContribution)) return;

    onSubmit({
      category,
      date,
      amount: parsedAmount,
      contribution: parsedContribution,
      note: note.trim() || undefined,
    });

    if (!editingEntry) {
      setAmount("");
      setContribution("");
      setNote("");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">
        {editingEntry ? "Edit Entry" : "Add New Entry"}
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as InvestmentCategory)}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {CATEGORY_CONFIG[cat].label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Total Value (ILS)</label>
          <input
            type="number"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="e.g. 150000"
            required
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Contribution (ILS)</label>
          <input
            type="number"
            step="0.01"
            value={contribution}
            onChange={(e) => setContribution(e.target.value)}
            placeholder="e.g. 5000"
            required
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent"
          />
        </div>
        <div className="sm:col-span-2 lg:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">Note (optional)</label>
          <input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Optional note..."
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent"
          />
        </div>
      </div>
      <div className="mt-4 flex gap-3">
        <button
          type="submit"
          className="px-4 py-2 bg-violet-600 text-white text-sm font-medium rounded-lg hover:bg-violet-700 transition-colors"
        >
          {editingEntry ? "Update Entry" : "Add Entry"}
        </button>
        {editingEntry && onCancelEdit && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="px-4 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-200 transition-colors"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
