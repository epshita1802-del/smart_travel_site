import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiBookOpen, FiHeart, FiCompass, FiArrowRight, FiBookmark, FiTrash2, FiSparkles } from "react-icons/fi";
import toast from "react-hot-toast";
import Loader from "../../components/Loader";
import { useAuth } from "../../context/AuthContext";
import * as bookingService from "../../services/bookingService";
import * as userService from "../../services/userService";
import { getTravelImage, DEFAULT_TRAVEL_IMAGE } from "../../utils/getTravelImage";

const STORAGE_KEY = "voyageai_saved_trips";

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

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold">Welcome back, {user?.name?.split(" ")[0]}</h1>
          <p className="text-ink/50 text-sm mt-0.5">Here's a summary of your Indian travel plans and bookings.</p>
        </div>
        <Link to="/ai-planner" className="btn-primary !py-2 !px-4 text-xs">
          <FiSparkles size={14} /> Plan New Trip with AI
        </Link>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card p-5">
          <FiBookOpen className="text-coral-500 mb-2.5" size={20} />
          <p className="font-display font-bold text-2xl">{activeBookings.length}</p>
          <p className="text-xs text-ink/50">Active bookings</p>
        </div>
        <div className="card p-5">
          <FiHeart className="text-coral-500 mb-2.5" size={20} />
          <p className="font-display font-bold text-2xl">{favorites.length}</p>
          <p className="text-xs text-ink/50">Saved tours</p>
        </div>
        <div className="card p-5">
          <FiBookmark className="text-coral-500 mb-2.5" size={20} />
          <p className="font-display font-bold text-2xl">{savedAiTrips.length}</p>
          <p className="text-xs text-ink/50">Saved AI trips</p>
        </div>
        <div className="card p-5">
          <FiCompass className="text-coral-500 mb-2.5" size={20} />
          <p className="font-display font-bold text-2xl">{bookings.length}</p>
          <p className="text-xs text-ink/50">Total trips booked</p>
        </div>
      </div>

      {upcoming && (
        <div className="card p-6 bg-ocean-gradient text-white flex items-center justify-between flex-wrap gap-4">
          <div>
            <p className="text-xs text-white/60 uppercase tracking-wider font-semibold mb-1">Next upcoming trip</p>
            <h3 className="font-display font-bold text-xl">{upcoming.tour?.title}</h3>
            <p className="text-white/75 text-sm mt-1">
              {new Date(upcoming.travelDate).toLocaleDateString("en-IN", { month: "long", day: "numeric", year: "numeric" })}
            </p>
          </div>
          <Link to="/dashboard/bookings" className="btn bg-white text-ocean-700 hover:bg-white/90">
            View details <FiArrowRight />
          </Link>
        </div>
      )}

      {/* Saved AI Plans Section */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-display font-semibold text-lg">Saved AI Trips</h2>
          <Link to="/ai-planner" className="text-xs font-semibold text-coral-600 hover:underline">Open AI Planner</Link>
        </div>
        {savedAiTrips.length === 0 ? (
          <div className="card p-6 text-center text-ink/50 text-sm">
            No saved AI itineraries yet. <Link to="/ai-planner" className="text-coral-600 font-semibold">Generate one with AI</Link>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 gap-3.5">
            {savedAiTrips.slice(0, 4).map((trip) => (
              <div key={trip.id} className="card p-4 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <span className="badge bg-coral-50 text-coral-700 text-[10px] capitalize mb-1">{trip.tool}</span>
                  <p className="font-semibold text-sm text-ink truncate">{trip.title}</p>
                  <p className="text-[11px] text-ink/45">Saved on {trip.savedAt}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Link to="/ai-planner" className="btn-outline !py-1 !px-2.5 text-xs">
                    Open
                  </Link>
                  <button
                    onClick={() => handleDeleteAiTrip(trip.id)}
                    className="p-1.5 text-ink/35 hover:text-red-500"
                    aria-label="Delete saved trip"
                  >
                    <FiTrash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Recent Bookings Section */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-display font-semibold text-lg">Recent bookings</h2>
          <Link to="/dashboard/bookings" className="text-xs font-semibold text-coral-600 hover:underline">View all</Link>
        </div>
        {bookings.length === 0 ? (
          <div className="card p-8 text-center text-ink/50 text-sm">
            No bookings yet. <Link to="/packages" className="text-coral-600 font-semibold">Browse tours</Link>
          </div>
        ) : (
          <div className="space-y-3">
            {bookings.slice(0, 3).map((b) => {
              const imgSrc = getTravelImage(b.tour?.coverImage, b.tour?.title || "");
              return (
                <div key={b._id} className="card p-4 flex items-center gap-4">
                  <img
                    src={imgSrc}
                    alt={b.tour?.title || "Tour"}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = DEFAULT_TRAVEL_IMAGE;
                    }}
                    className="w-16 h-16 rounded-xl object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm truncate">{b.tour?.title}</p>
                    <p className="text-xs text-ink/45">
                      {new Date(b.travelDate).toLocaleDateString("en-IN")} • ₹{Number(b.totalPrice || 0).toLocaleString("en-IN")}
                    </p>
                  </div>
                  <span className={`badge capitalize shrink-0 ${
                    b.status === "confirmed" ? "bg-ocean-50 text-ocean-700" :
                    b.status === "cancelled" ? "bg-coral-50 text-coral-700" : "bg-sand-100 text-ink/60"
                  }`}>{b.status}</span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Overview;
