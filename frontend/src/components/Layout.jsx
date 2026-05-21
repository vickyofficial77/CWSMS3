import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  BarChart3,
  Car,
  ClipboardList,
  CreditCard,
  LogOut,
  Menu,
  Package,
  Sparkles,
  X,
} from "lucide-react";
import { useState } from "react";
import { logoutUser } from "../api/authApi";
import { Settings } from "lucide-react";

const links = [
  { name: "Dashboard", path: "/dashboard", icon: BarChart3 },
  { name: "Cars", path: "/cars", icon: Car },
  { name: "Packages", path: "/packages", icon: Package },
  { name: "Service Package", path: "/services", icon: ClipboardList },
  { name: "Payments", path: "/payments", icon: CreditCard },
  { name: "Reports", path: "/reports", icon: BarChart3 },
  { name: "Settings", path: "/settings", icon: Settings },
];

export default function Layout() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logoutUser();
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-[#f6f8fb] text-slate-900">
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[290px] max-w-[86vw] flex-col border-r border-slate-200 bg-white shadow-[20px_0_60px_rgba(15,23,42,0.12)] transition-transform duration-300 lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="shrink-0 px-5 pb-5 pt-6">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-600 to-emerald-500 text-white shadow-lg shadow-teal-600/20">
                <Sparkles size={24} />
              </div>

              <div>
                <h1 className="text-xl font-black tracking-tight text-slate-950">
                  Car wash 
                </h1>
                <p className="text-xs font-semibold text-slate-400">
                  CWSMS3 Panel
                </p>
              </div>
            </div>

            <button
              onClick={() => setOpen(false)}
              className="flex h-10 w-10 items-center justify-center rounded-2xl border border-slate-200 text-slate-600 lg:hidden"
            >
              <X size={20} />
            </button>
          </div>

          <div className="mt-6 h-px bg-slate-100" />
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-4">
          <nav className="space-y-2">
            {links.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-extrabold transition ${
                      isActive
                        ? "bg-slate-950 text-white shadow-lg shadow-slate-950/15"
                        : "text-slate-500 hover:bg-slate-100 hover:text-slate-950"
                    }`
                  }
                >
                  <Icon size={18} />
                  <span>{item.name}</span>
                </NavLink>
              );
            })}
          </nav>

          <div className="mt-6 rounded-3xl bg-gradient-to-br from-teal-50 to-emerald-50 p-4">
            <p className="text-sm font-black text-slate-800">
              Car Washing System
            </p>
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Manage services, payments and reports professionally.
            </p>
          </div>
        </div>

        <div className="shrink-0 border-t border-slate-100 bg-white p-5">
          <button
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-red-50 px-4 py-3 text-sm font-black text-red-600 transition hover:bg-red-600 hover:text-white"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      <main className="min-h-screen lg:pl-[290px]">
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 px-4 py-4 backdrop-blur-xl sm:px-5 lg:px-8">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setOpen(true)}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-700 lg:hidden"
            >
              <Menu size={22} />
            </button>

            <div className="min-w-0">
              <h2 className="truncate text-base font-black text-slate-950 sm:text-lg">
                CAR WASH SYSTEM
             </h2>
              <p className="truncate text-xs font-medium text-slate-500 sm:text-sm">
                Cars • Packages • Services • Payments • Reports • Settings
              </p>
            </div>
          </div>
        </header>

        <section className="p-4 sm:p-5 lg:p-8">
          <Outlet />
        </section>
      </main>
    </div>
  );
}