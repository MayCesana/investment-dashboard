import { NavLink } from "react-router-dom";
import { HomeIcon, TableCellsIcon } from "@heroicons/react/24/outline";
import { CATEGORIES, CATEGORY_CONFIG } from "../../lib/constants";

export default function Sidebar() {
  return (
    <nav className="w-64 bg-gray-50 border-r border-gray-200 min-h-screen p-4 flex flex-col gap-1">
      <NavLink
        to="/"
        end
        className={({ isActive }) =>
          `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
            isActive
              ? "bg-violet-100 text-violet-700"
              : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
          }`
        }
      >
        <HomeIcon className="h-5 w-5 shrink-0" />
        Dashboard
      </NavLink>
      <NavLink
        to="/entries"
        className={({ isActive }) =>
          `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
            isActive
              ? "bg-violet-100 text-violet-700"
              : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
          }`
        }
      >
        <TableCellsIcon className="h-5 w-5 shrink-0" />
        Entries
      </NavLink>

      <div className="mt-3 mb-1 px-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">
        Accounts
      </div>

      {CATEGORIES.map((cat) => {
        const config = CATEGORY_CONFIG[cat];
        return (
          <NavLink
            key={cat}
            to={`/category/${cat}`}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? "bg-violet-100 text-violet-700"
                  : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
              }`
            }
          >
            <img
              src={config.logo}
              alt={config.company}
              className="h-5 w-5 shrink-0 object-contain rounded"
            />
            {config.shortLabel}
          </NavLink>
        );
      })}
    </nav>
  );
}
