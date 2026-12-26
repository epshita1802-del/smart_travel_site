import { NavLink, Outlet } from "react-router-dom";
import { FiSettings, FiStar } from "react-icons/fi";
import { useAuth } from "../../../context/AuthContext";
import { useSeasonalTheme } from "../../../context/SeasonalThemeContext";

const tabs = [
  { to: "/dashboard/admin", label: "Overview", end: true },
  { to: "/dashboard/admin/offers", label: "Themes & Offers" },
  { to: "/dashboard/admin/users", label: "Users" },
  { to: "/dashboard/admin/destinations", label: "Destinations" },
  { to: "/dashboard/admin/tours", label: "Tours" },
  { to: "/dashboard/admin/bookings", label: "Bookings" },
  { to: "/dashboard/admin/reviews", label: "Reviews" },
  { to: "/dashboard/admin/messages", label: "Messages" },
];

const AdminLayout = () => {
  const { user } = useAuth();
  const { currentTheme } = useSeasonalTheme();
  const isDemoAdmin = user?.email?.toLowerCase() === "admin@voyageai.com";

  return (
    <div className="space-y-6">
      <div
        style={{ background: currentTheme.colors.bannerBg }}
        className="card p-5 sm:p-6 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-0"
      >
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1.5">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider bg-white/15 px-3 py-0.5 rounded-full">
              <FiSettings size={12} />{" "}
              {isDemoAdmin ? "Demo Admin (Safe Read-Only)" : "Super Admin (Full Access)"}
            </span>
            {currentTheme.isFestive && (
              <span className="inline-flex items-center gap-1 text-[11px] font-bold bg-white/20 text-white px-3 py-0.5 rounded-full">
                <FiStar size={11} /> {currentTheme.name}
              </span>
            )}
          </div>
          <h1 className="text-2xl sm:text-3xl font-display font-bold">Admin Control Center</h1>
          <p className="text-white/80 text-xs sm:text-sm mt-0.5">
            {isDemoAdmin
              ? "Previewing live platform analytics & 28 seasonal themes. Database deletions are protected."
              : "Manage users, Indian tours, destinations, bookings, offers, and 28 seasonal themes."}
          </p>
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
        {tabs.map((tab) => (
          <NavLink
            key={tab.to}
            to={tab.to}
            end={tab.end}
            className={({ isActive }) =>
              `px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-colors ${
                isActive
                  ? "bg-ocean-700 text-white shadow-sm"
                  : "bg-white text-ink/65 hover:text-ink border border-ink/5"
              }`
            }
          >
            {tab.label}
          </NavLink>
        ))}
      </div>

      <Outlet />
    </div>
  );
};

export default AdminLayout;
