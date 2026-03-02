import { ChartBarIcon } from "@heroicons/react/24/solid";

export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center gap-3">
      <ChartBarIcon className="h-7 w-7 text-violet-600" />
      <h1 className="text-xl font-bold text-gray-900">Investment Dashboard</h1>
    </header>
  );
}
