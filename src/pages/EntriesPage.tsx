import { useState } from "react";
import { useInvestments } from "../hooks/useInvestments";
import EntryForm from "../components/forms/EntryForm";
import EntriesTable from "../components/tables/EntriesTable";
import type { InvestmentEntry, EntryFormData } from "../types/investment";

export default function EntriesPage() {
  const { entries, addEntry, updateEntry, deleteEntry } = useInvestments();
  const [editingEntry, setEditingEntry] = useState<InvestmentEntry | null>(null);

  function handleSubmit(data: EntryFormData) {
    if (editingEntry) {
      updateEntry(editingEntry.id, data);
      setEditingEntry(null);
    } else {
      addEntry(data);
    }
  }

  function handleDelete(id: string) {
    if (confirm("Delete this entry?")) {
      deleteEntry(id);
      if (editingEntry?.id === id) {
        setEditingEntry(null);
      }
    }
  }

  return (
    <div className="space-y-6">
      <EntryForm
        onSubmit={handleSubmit}
        editingEntry={editingEntry}
        onCancelEdit={() => setEditingEntry(null)}
      />
      <EntriesTable
        entries={entries}
        onEdit={setEditingEntry}
        onDelete={handleDelete}
      />
    </div>
  );
}
