import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FiBookOpen, FiHeart, FiCompass, FiArrowRight, FiStar, FiCalendar, FiMapPin, FiPackage,
} from "react-icons/fi";
import toast from "react-hot-toast";
import Loader from "../../components/Loader";
import AmbientTravelDecor from "../../components/AmbientTravelDecor";
import { useAuth } from "../../context/AuthContext";
import * as bookingService from "../../services/bookingService";
import * as userService from "../../services/userService";

const STORAGE_KEY = "voyageai_saved_trips";
const FALLBACK_IMG = "https://" + "unsplash.com";

const getSafeImg = (url) =>
  url && url.startsWith("https://") && !url.includes("localhost") ? url : FALLBACK_IMG;

const Overview = () => {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [savedAiTrips, setSavedAiTrips] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    } catch {
      return [];
    }
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [b, f] = await Promise.all([bookingService.getMyBookings(), userService.getFavorites()]);
        setBookings(b || []);
        setFavorites(f || []);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const handleDeleteAiTrip = (id) => {
    const updated = savedAiTrips.filter((t) => t.id !== id);
    setSavedAiTrips(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    toast.success("Removed saved AI trip");
  };

  if (loading) return <Loader full />;

  const activeBookings = bookings.filter((b) => b.status !== "cancelled");
  const upcoming = activeBookings
    .filter((b) => new Date(b.travelDate) > new Date())
    .sort((a, b) => new Date(a.travelDate) - new Date(b.travelDate))[0];

  const stats = [
    {
      label: "Active Bookings",
      value: activeBookings.length,
      sub: "Confirmed & pending",
      icon: FiBookOpen,
      iconBg: "bg-coral-50 text-coral-600",
      link: "/dashboard/bookings",
    },
    {
      label: "Saved Tours",
      value: favorites.length,
      sub: "In your wishlist",
      icon: FiHeart,
      iconBg: "bg-rose-50 text-rose-600",
      link: "/dashboard/favorites",
    },
    {
      label: "Saved AI Plans",
      value: savedAiTrips.length,
      sub: "Custom itineraries",
      icon: FiStar,
      iconBg: "bg-amber-50 text-amber-600",
      link: "/ai-planner",
    },
    {
      label: "Total Journeys",
      value: bookings.length,
      sub: "All-time history",
      icon: FiCompass,
      iconBg: "bg-ocean-50 text-ocean-700",
      link: "/dashboard/bookings",
    },
  ];

  return (
    <div className="space-y-7 relative">
      <AmbientTravelDecor />

      {/* Top Welcome Banner */}
      <div className="card p-6 sm:p-7 bg-ocean-gradient text-white relative overflow-hidden z-10">
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="inline-block text-[11px] font-semibold uppercase tracking-wider bg-white/15 px-3 py-1 rounded-full mb-2">
              Traveler Dashboard
            </span>
            <h1 className="text-2xl sm:text-3xl font-display font-bold">
              Namaste, {user?.name?.split(" ")[0] || "Traveler"}!
            </h1>
            <p className="text-white/80 text-sm mt-1 max-w-lg">
              Manage your Indian tour bookings, saved wishlist, and AI-crafted itineraries all in one place.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 shrink-0">
            <Link to="/ai-planner" className="btn bg-coral-500 hover:bg-coral-600 text-white border-0 shadow-lg !py-2.5 !px-4 text-xs">
              <FiStar size={14} /> AI Trip Planner
            </Link>
            <Link to="/packages" className="btn bg-white/15 hover:bg-white/25 text-white border border-white/20 !py-2.5 !px-4 text-xs">
              Explore Tours
            </Link>
          </div>
        </div>
      </div>

      {/* 4 Enhanced Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 relative z-10">
        {stats.map((s) => (
          <Link
            key={s.label}
            to={s.link}
            className="card p-5 hover:-translate-y-1 transition-all duration-200 group border border-ink/5 hover:border-coral-500/30"
          >
            <div className="flex items-center justify-between mb-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${s.iconBg}`}>
                <s.icon size={19} />
              </div>
              <FiArrowRight className="text-ink/25 group-hover:text-coral-500 group-hover:translate-x-0.5 transition-all" size={15} />
            </div>
            <p className="font-display font-bold text-2xl text-ink">{s.value}</p>
            <p className="font-semibold text-xs text-ink/80 mt-0.5">{s.label}</p>
            <p className="text-[11px] text-ink/45 mt-0.5">{s.sub}</p>
          </Link>
        ))}
      </div>

      {/* Upcoming Trip Highlight (if booked) */}
      {upcoming && (
        <div className="card p-5 border-l-4 border-l-coral-500 flex items-center justify-between flex-wrap gap-4 relative z-10">
          <div className="flex items-center gap-4">
            <img
              src={getSafeImg(upcoming.tour?.coverImage)}
              alt=""
              className="w-16 h-16 rounded-xl object-cover shrink-0"
            />
            <div>
              <span className="badge bg-emerald-50 text-emerald-700 text-[10px] font-bold uppercase mb-1">
                Next Upcoming Trip
              </span>
              <h3 className="font-display font-bold text-lg text-ink">{upcoming.tour?.title}</h3>
              <p className="text-ink/55 text-xs mt-0.5 flex items-center gap-1.5">
                <FiCalendar className="text-coral-500" />
                {new Date(upcoming.travelDate).toLocaleDateString("en-IN", { month: "long", day: "numeric", year: "numeric" })}
              </p>
            </div>
          </div>
          <Link to="/dashboard/bookings" className="btn-primary !py-2 !px-4 text-xs">
            View Voucher <FiArrowRight />
          </Link>
        </div>
      )}

      {/* Quick Action Launchpad */}
      <div className="grid sm:grid-cols-3 gap-4 relative z-10">
        <Link to="/ai-planner" className="card p-4 flex items-center gap-3.5 hover:border-coral-500/40 border border-transparent transition-colors">
          <div className="w-11 h-11 rounded-xl bg-coral-50 text-coral-600 flex items-center justify-center shrink-0">
            <FiCalendar size={20} />
          </div>
          <div>
            <p className="font-semibold text-sm text-ink">Day-Wise Itinerary</p>
            <p className="text-xs text-ink/50">Build a custom Indian route</p>
          </div>
        </Link>
        <Link to="/ai-planner" className="card p-4 flex items-center gap-3.5 hover:border-coral-500/40 border border-transparent transition-colors">
          <div className="w-11 h-11 rounded-xl bg-ocean-50 text-ocean-700 flex items-center justify-center shrink-0">
            <FiPackage size={20} />
          </div>
          <div>
            <p className="font-semibold text-sm text-ink">Smart Packing List</p>
            <p className="text-xs text-ink/50">Weather & trek gear checklist</p>
          </div>
        </Link>
        <Link to="/destinations" className="card p-4 flex items-center gap-3.5 hover:border-coral-500/40 border border-transparent transition-colors">
          <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
            <FiMapPin size={20} />
          </div>
          <div>
            <p className="font-semibold text-sm text-ink">Explore Destinations</p>
            <p className="text-xs text-ink/50">20+ curated Indian retreats</p>
          </div>
        </Link>
      </div>

      {/* Saved AI Trips */}
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-display font-bold text-lg text-ink">Saved AI Trips</h2>
          <Link to="/ai-planner" className="text-xs font-semibold text-coral-600 hover:underline">
            + Create New Plan
          </Link>
        </div>
        {savedAiTrips.length === 0 ? (
          <div className="card p-6 flex flex-col sm:flex-row items-center justify-between gap-4 bg-white/90">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-full bg-coral-50 text-coral-500 flex items-center justify-center shrink-0">
                <FiStar size={20} />
              </div>
              <div>
                <p className="font-semibold text-sm text-ink">No saved AI itineraries yet</p>
                <p className="text-xs text-ink/50">Generate an itinerary or destination match and click "Save Trip".</p>
              </div>
            </div>
            <Link to="/ai-planner" className="btn-outline !py-2 !px-4 text-xs shrink-0">
              Try AI Planner
            </Link>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 gap-4">
            {savedAiTrips.slice(0, 4).map((trip) => (
              <div key={trip.id} className="card p-4 flex items-center justify-between gap-3 border border-ink/5">
                <div className="min-w-0">
                  <span className="badge bg-coral-50 text-coral-700 text-[10px] font-bold uppercase mb-1">
                    {trip.tool}
                  </span>
                  <p className="font-semibold text-sm text-ink truncate">{trip.title}</p>
                  <p className="text-[11px] text-ink/45 mt-0.5">Saved on {trip.savedAt}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Link to="/ai-planner" className="btn-primary !py-1.5 !px-3 text-xs">
                    Open
                  </Link>
                  <button
                    onClick={() => handleDeleteAiTrip(trip.id)}
                    className="px-2 py-1 text-xs font-semibold text-ink/40 hover:text-red-500"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Recent Bookings */}
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-display font-bold text-lg text-ink">Recent Bookings</h2>
          <Link to="/dashboard/bookings" className="text-xs font-semibold text-coral-600 hover:underline">
            View all
          </Link>
        </div>
        {bookings.length === 0 ? (
          <div className="card p-6 flex flex-col sm:flex-row items-center justify-between gap-4 bg-white/90">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-full bg-ocean-50 text-ocean-700 flex items-center justify-center shrink-0">
                <FiCompass size={20} />
              </div>
              <div>
                <p className="font-semibold text-sm text-ink">Ready for your next adventure?</p>
                <p className="text-xs text-ink/50">Browse our curated Indian tour packages and book in seconds.</p>
              </div>
            </div>
            <Link to="/packages" className="btn-primary !py-2 !px-4 text-xs shrink-0">
              Browse Packages
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {bookings.slice(0, 3).map((b) => (
              <div key={b._id} className="card p-4 flex items-center gap-4 border border-ink/5">
                <img
                  src={getSafeImg(b.tour?.coverImage)}
                  alt={b.tour?.title || "Tour"}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = FALLBACK_IMG;
                  }}
                  className="w-16 h-16 rounded-xl object-cover shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm truncate text-ink">{b.tour?.title}</p>
                  <p className="text-xs text-ink/50 mt-0.5">
                    {new Date(b.travelDate).toLocaleDateString("en-IN")} • ₹{Number(b.totalPrice || 0).toLocaleString("en-IN")}
                  </p>
                </div>
                <span className={`badge capitalize shrink-0 ${
                  b.status === "confirmed" ? "bg-emerald-50 text-emerald-700" :
                  b.status === "cancelled" ? "bg-coral-50 text-coral-700" : "bg-amber-50 text-amber-700"
                }`}>{b.status}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Overview;
