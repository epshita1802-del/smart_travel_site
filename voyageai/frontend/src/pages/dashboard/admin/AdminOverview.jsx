import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import {
  FiUsers, FiMap, FiPackage, FiBookOpen, FiStar, FiArrowRight, FiTag, FiCheck,
} from "react-icons/fi";
import { FaRupeeSign } from "react-icons/fa";
import Loader from "../../../components/Loader";
import { SEASONAL_THEMES, useSeasonalTheme } from "../../../context/SeasonalThemeContext";
import * as userService from "../../../services/userService";
import * as tourService from "../../../services/tourService";
import * as destinationService from "../../../services/destinationService";
import * as bookingService from "../../../services/bookingService";
import * as reviewService from "../../../services/reviewService";

const AdminOverview = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const { themeId, setThemeId, isFestive } = useSeasonalTheme();

  useEffect(() => {
    const load = async () => {
      try {
        const [users, tours, destinations, bookings, reviews] = await Promise.all([
          userService.getUsers(),
          tourService.getTours({ limit: 1000 }),
          destinationService.getDestinations({ limit: 1000 }),
          bookingService.getAllBookings(),
          reviewService.getAllReviews(),
        ]);

        const revenue = bookings
          .filter((b) => b.status !== "cancelled")
          .reduce((sum, b) => sum + b.totalPrice, 0);

        setStats({
          users: users.length,
          tours: tours.total ?? tours.data.length,
          destinations: destinations.total ?? destinations.data.length,
          bookings: bookings.length,
          reviews: reviews.length,
          revenue,
        });
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading || !stats) return <Loader full />;

  const cards = [
    { label: "Total Users", value: stats.users, sub: "Registered accounts", icon: FiUsers, color: "bg-ocean-50 text-ocean-700", link: "/dashboard/admin/users" },
    { label: "Destinations", value: stats.destinations, sub: "Indian regions live", icon: FiMap, color: "bg-coral-50 text-coral-600", link: "/dashboard/admin/destinations" },
    { label: "Tour Packages", value: stats.tours, sub: "Published itineraries", icon: FiPackage, color: "bg-amber-50 text-amber-700", link: "/dashboard/admin/tours" },
    { label: "Bookings", value: stats.bookings, sub: "All reservations", icon: FiBookOpen, color: "bg-emerald-50 text-emerald-700", link: "/dashboard/admin/bookings" },
    { label: "Traveler Reviews", value: stats.reviews, sub: "Verified feedback", icon: FiStar, color: "bg-rose-50 text-rose-600", link: "/dashboard/admin/reviews" },
    { label: "Total Revenue", value: `₹${stats.revenue.toLocaleString("en-IN")}`, sub: "Confirmed bookings", icon: FaRupeeSign, color: "bg-ocean-50 text-ocean-700", link: "/dashboard/admin/bookings" },
  ];

  return (
    <div className="space-y-7">
      {/* Seasonal & Festive Theme Studio */}
      <div className="card p-6 border border-ink/5">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-display font-bold text-lg text-ink">
                Seasonal &amp; Festive Theme Studio
              </h2>
              {isFestive && (
                <span className="badge bg-coral-50 text-coral-700 text-[11px] font-bold">
                  Offers Tab Enabled
                </span>
              )}
            </div>
            <p className="text-xs text-ink/55 mt-0.5">
              Activate a seasonal theme to add festive animations, promo banners, and the exclusive{" "}
              <span className="font-semibold text-ink">Offers</span> tab in the top navigation.
            </p>
          </div>
          {isFestive && (
            <Link to="/offers" className="btn-primary !py-2 !px-4 text-xs">
              <FiTag size={13} /> Preview Offers Page
            </Link>
          )}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {Object.values(SEASONAL_THEMES).map((theme) => {
            const active = themeId === theme.id;
            return (
              <button
                key={theme.id}
                type="button"
                onClick={() => {
                  setThemeId(theme.id);
                  toast.success(
                    theme.isFestive
                      ? `${theme.name} activated! "Offers" tab is now live in Navbar.`
                      : "Switched back to Default Editorial theme."
                  );
                }}
                className={`p-4 rounded-2xl border text-left transition-all relative overflow-hidden ${
                  active
                    ? "border-coral-500 bg-coral-50/40 shadow-sm"
                    : "border-ink/10 bg-white hover:border-ink/25"
                }`}
              >
                <div className={`h-2 w-full rounded-full bg-gradient-to-r ${theme.accentGradient} mb-3`} />
                <div className="flex items-center justify-between gap-2">
                  <p className="font-display font-bold text-sm text-ink">{theme.name}</p>
                  {active && (
                    <span className="w-5 h-5 rounded-full bg-coral-500 text-white flex items-center justify-center shrink-0">
                      <FiCheck size={12} />
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-ink/50 mt-1">
                  {theme.isFestive ? `${theme.badge} • Code ${theme.promoCode}` : "Standard clean look • Offers tab hidden"}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Enhanced 6-Card Analytics Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {cards.map((c) => (
          <Link
            key={c.label}
            to={c.link}
            className="card p-6 hover:-translate-y-1 transition-all duration-200 group border border-ink/5 hover:border-coral-500/30"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${c.color}`}>
                <c.icon size={20} />
              </div>
              <FiArrowRight className="text-ink/25 group-hover:text-coral-500 group-hover:translate-x-0.5 transition-all" size={16} />
            </div>
            <p className="font-display font-bold text-2xl text-ink">{c.value}</p>
            <p className="font-semibold text-xs text-ink/80 mt-0.5">{c.label}</p>
            <p className="text-[11px] text-ink/45 mt-0.5">{c.sub}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default AdminOverview;
