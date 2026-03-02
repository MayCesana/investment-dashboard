import { PencilIcon, TrashIcon } from "@heroicons/react/24/outline";
import type { InvestmentEntry } from "../../types/investment";
import { CATEGORY_CONFIG } from "../../lib/constants";
import { formatCurrency, formatDate } from "../../lib/formatters";

interface EntriesTableProps {
  entries: InvestmentEntry[];
  onEdit: (entry: InvestmentEntry) => void;
  onDelete: (id: string) => void;
}

export default function EntriesTable({ entries, onEdit, onDelete }: EntriesTableProps) {
  const sorted = [...entries].sort((a, b) => b.date.localeCompare(a.date));

  if (sorted.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
        <p className="text-gray-500">No entries yet. Add your first investment entry above.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-gray-50 border-b border-gray-200">
            <th className="text-left px-4 py-3 font-medium text-gray-600">Date</th>
            <th className="text-left px-4 py-3 font-medium text-gray-600">Category</th>
            <th className="text-right px-4 py-3 font-medium text-gray-600">Value</th>
            <th className="text-right px-4 py-3 font-medium text-gray-600">Contribution</th>
            <th className="text-left px-4 py-3 font-medium text-gray-600">Note</th>
            <th className="text-right px-4 py-3 font-medium text-gray-600">Actions</th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((entry) => {
            const config = CATEGORY_CONFIG[entry.category];
            return (
              <tr key={entry.id} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="px-4 py-3 text-gray-900">{formatDate(entry.date)}</td>
                <td className="px-4 py-3">
                  <span
                    className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
                    style={{
                      backgroundColor: `${config.color}15`,
                      color: config.color,
                    }}
                  >
                    {config.shortLabel}
                  </span>
                </td>
                <td className="px-4 py-3 text-right text-gray-900 font-medium">
                  {formatCurrency(entry.amount)}
                </td>
                <td className="px-4 py-3 text-right text-gray-600">
                  {formatCurrency(entry.contribution)}
                </td>
                <td className="px-4 py-3 text-gray-500 max-w-[200px] truncate">
                  {entry.note || "—"}
                </td>
                <td className="px-4 py-3 text-right">
                  <div className="flex justify-end gap-1">
                    <button
                      onClick={() => onEdit(entry)}
                      className="p-1.5 text-gray-400 hover:text-violet-600 rounded-lg hover:bg-violet-50 transition-colors"
                    >
                      <PencilIcon className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => onDelete(entry.id)}
                      className="p-1.5 text-gray-400 hover:text-red-600 rounded-lg hover:bg-red-50 transition-colors"
                    >
                      <TrashIcon className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
