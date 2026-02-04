import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="w-64 bg-gray-900 text-white flex flex-col">
      <div className="h-14 flex items-center px-6 font-bold text-lg border-b border-gray-700">
        Dashboard
      </div>

      <nav className="flex-1 px-4 py-6 space-y-2">
        <Link
          to="/dashboard"
          className="block px-4 py-2 rounded hover:bg-gray-700"
        >
          Home
        </Link>

        <Link
          to="/employees"
          className="block px-4 py-2 rounded hover:bg-gray-700"
        >
          Employees
        </Link>
      </nav>
    </aside>
  );
}

export default Sidebar;
