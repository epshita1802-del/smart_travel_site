import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FiUsers, FiMap, FiPackage, FiBookOpen, FiStar, FiArrowRight,
} from "react-icons/fi";
import Loader from "../../../components/Loader";
import { useSeasonalTheme } from "../../../context/SeasonalThemeContext";
import * as userService from "../../../services/userService";
import * as tourService from "../../../services/tourService";
import * as destinationService from "../../../services/destinationService";
import * as bookingService from "../../../services/bookingService";
import * as reviewService from "../../../services/reviewService";

const AdminOverview = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const { currentTheme, isFestive } = useSeasonalTheme();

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
    { label: "Total Revenue", value: `₹${stats.revenue.toLocaleString("en-IN")}`, sub: "Confirmed bookings", icon: FiStar, color: "bg-ocean-50 text-ocean-700", link: "/dashboard/admin/bookings" },
  ];

  return (
    <div className="space-y-7">
      {/* Quick Banner Linking to the 28-Theme Studio & Offers Manager */}
      <div className="card p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-ink/5">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="font-display font-bold text-lg text-ink">
              Active Theme: {currentTheme.name}
            </h2>
            {isFestive && (
              <span className="badge bg-coral-50 text-coral-700 text-[11px] font-bold">
                Offers Tab Live
              </span>
            )}
          </div>
          <p className="text-xs text-ink/55 mt-0.5">
            Switch among 28 Indian festival, seasonal &amp; occasion themes or manage Solo/Couple/Family offers.
          </p>
        </div>
        <Link to="/dashboard/admin/offers" className="btn-primary !py-2 !px-4 text-xs shrink-0">
          <FiStar size={14} /> Open Themes &amp; Offers <FiArrowRight />
        </Link>
      </div>

      {/* 6 Analytics Cards */}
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
