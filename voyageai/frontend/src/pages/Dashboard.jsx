import { NavLink, Outlet } from "react-router-dom";
import { FiGrid, FiBookOpen, FiHeart, FiUser, FiSettings } from "react-icons/fi";
import { useAuth } from "../context/AuthContext";

const Dashboard = () => {
  const { user, isAdmin } = useAuth();

  const links = [
    { to: "/dashboard", label: "Overview", icon: FiGrid, end: true },
    { to: "/dashboard/bookings", label: "My Bookings", icon: FiBookOpen },
    { to: "/dashboard/favorites", label: "Favorites", icon: FiHeart },
    { to: "/dashboard/profile", label: "Edit Profile", icon: FiUser },
  ];

  if (isAdmin) {
    links.push({ to: "/dashboard/admin", label: "Admin Panel", icon: FiSettings });
  }

  return (
    <div className="container-app py-10 relative z-10">
      <div className="grid lg:grid-cols-[260px_1fr] gap-8">
        <aside
          style={{ backgroundColor: "#ffffff" }}
          className="bg-white rounded-2xl shadow-xl border border-ink/10 p-5 h-fit lg:sticky lg:top-24 relative z-20"
        >
          <div className="flex items-center gap-3 pb-4 mb-4 border-b border-ink/10">
            <div
              style={{ backgroundColor: "var(--theme-secondary)" }}
              className="w-11 h-11 rounded-2xl flex items-center justify-center text-white font-display font-bold text-lg shrink-0"
            >
              {(user?.name?.charAt(0) || "U").toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="font-display font-bold text-sm text-ink truncate">{user?.name}</p>
              <p className="text-xs text-ink/50 capitalize">{user?.role}</p>
            </div>
          </div>

          <nav className="space-y-1">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.end}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                    isActive
                      ? "text-white shadow-sm"
                      : "text-ink/75 hover:text-ink hover:bg-ink/5"
                  }`
                }
                style={({ isActive }) =>
                  isActive ? { backgroundColor: "var(--theme-primary)" } : undefined
                }
              >
                <l.icon size={16} />
                {l.label}
              </NavLink>
            ))}
          </nav>
        </aside>

        <div className="min-w-0 relative z-10">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
