import { NavLink, Outlet } from "react-router-dom";
import { LayoutDashboard, Package, Users } from "lucide-react";

const AdminLayout = () => {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <aside className="w-64 bg-black p-6 text-white">
        <h1 className="mb-12 text-2xl font-extrabold">
          SHEGLAM
          <span className="text-pink-400">.</span>
        </h1>

        <p className="mb-5 text-xs uppercase tracking-widest text-gray-400">
          Menu
        </p>

        <nav className="flex flex-col gap-3">
          <NavLink
            to="/admin"
            end
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-4 py-3 transition ${
                isActive
                  ? "bg-pink-500 text-white"
                  : "text-gray-300 hover:bg-gray-800"
              }`
            }
          >
            <LayoutDashboard size={20} />
            Dashboard
          </NavLink>

          <NavLink
            to="/admin/products"
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-4 py-3 transition ${
                isActive
                  ? "bg-pink-500 text-white"
                  : "text-gray-300 hover:bg-gray-800"
              }`
            }
          >
            <Package size={20} />
            Products
          </NavLink>

          <NavLink
            to="/admin/users"
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-4 py-3 transition ${
                isActive
                  ? "bg-pink-500 text-white"
                  : "text-gray-300 hover:bg-gray-800"
              }`
            }
          >
            <Users size={20} />
            Users
          </NavLink>
        </nav>
      </aside>

      <div className="flex-1">
        <header className="flex h-20 items-center justify-between bg-white px-8 shadow-sm">
          <h2 className="text-xl font-bold text-pink-500">Admin Panel</h2>
        </header>

        <main className="p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
