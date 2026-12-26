import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { FiCalendar, FiUsers, FiX, FiMapPin } from "react-icons/fi";
import Loader from "../../components/Loader";
import EmptyState from "../../components/EmptyState";
import ConfirmModal from "../../components/ConfirmModal";
import * as bookingService from "../../services/bookingService";
import { getErrorMessage } from "../../services/api";

const FALLBACK_IMG = "https://" + "unsplash.com";

const getSafeImg = (url) =>
  url && url.startsWith("https://") && !url.includes("localhost") ? url : FALLBACK_IMG;

const statusStyles = {
  pending: "bg-amber-50 text-amber-700",
  confirmed: "bg-emerald-50 text-emerald-700",
  completed: "bg-ocean-50 text-ocean-700",
  cancelled: "bg-ink/5 text-ink/40",
};

const Bookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancelTarget, setCancelTarget] = useState(null);
  const [filter, setFilter] = useState("all");

  const load = async () => {
    setLoading(true);
    try {
      const data = await bookingService.getMyBookings();
      setBookings(data || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleCancel = async () => {
    try {
      await bookingService.cancelBooking(cancelTarget._id, "Cancelled by user from dashboard");
      toast.success("Booking cancelled");
      setCancelTarget(null);
      load();
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  const filtered = filter === "all" ? bookings : bookings.filter((b) => b.status === filter);

  if (loading) return <Loader full />;

  return (
    <div>
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-display font-bold">My Bookings</h1>
          <p className="text-xs text-ink/50 mt-0.5">Manage your upcoming and past Indian tour reservations.</p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {["all", "pending", "confirmed", "completed", "cancelled"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold capitalize transition-colors ${
                filter === f ? "bg-coral-500 text-white" : "bg-white text-ink/60 hover:text-ink border border-ink/5"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState title="No bookings found" message="You haven't made any bookings in this category yet." action={<Link to="/packages" className="btn-primary">Browse Tours</Link>} />
      ) : (
        <div className="space-y-4">
          {filtered.map((b) => {
            const rawName = (b.tour?.destination?.name || "").trim();
            const cityFromTitle = (b.tour?.title || "").split(" ")[0];
            const locText = rawName ? `${rawName}, India` : cityFromTitle ? `${cityFromTitle}, India` : "India";

            return (
              <div key={b._id} className="card p-4 sm:p-5 flex flex-col sm:flex-row gap-4 sm:items-center">
                <img
                  src={getSafeImg(b.tour?.coverImage)}
                  alt={b.tour?.title || "Tour"}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = FALLBACK_IMG;
                  }}
                  className="w-full sm:w-28 h-28 rounded-xl object-cover shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <Link to={b.tour?.slug ? `/packages/${b.tour.slug}` : "/packages"} className="font-semibold hover:text-coral-600 transition-colors">
                      {b.tour?.title}
                    </Link>
                    <span className={`badge capitalize ${statusStyles[b.status]}`}>{b.status}</span>
                  </div>
                  <p className="text-xs text-ink/45 mb-2 flex items-center gap-1">
                    <FiMapPin size={12} className="text-coral-500" /> {locText}
                  </p>
                  <div className="flex flex-wrap items-center gap-4 text-xs text-ink/55">
                    <span className="flex items-center gap-1">
                      <FiCalendar /> {new Date(b.travelDate).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                    </span>
                    <span className="flex items-center gap-1">
                      <FiUsers /> {b.numOfTravelers} traveler{b.numOfTravelers > 1 ? "s" : ""}
                    </span>
                  </div>
                </div>
                <div className="sm:text-right shrink-0 flex sm:flex-col items-center sm:items-end justify-between border-t sm:border-t-0 pt-3 sm:pt-0 border-ink/5">
                  <p className="font-display font-bold text-lg text-ocean-700 sm:mb-2">
                    ₹{Number(b.totalPrice || 0).toLocaleString("en-IN")}
                  </p>
                  {(b.status === "pending" || b.status === "confirmed") && (
                    <button onClick={() => setCancelTarget(b)} className="text-xs font-semibold text-coral-600 hover:underline flex items-center gap-1">
                      <FiX size={13} /> Cancel Booking
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      <ConfirmModal
        open={!!cancelTarget}
        title="Cancel this booking?"
        message="This action cannot be undone. Your booking will be marked as cancelled."
        confirmLabel="Yes, cancel it"
        onConfirm={handleCancel}
        onCancel={() => setCancelTarget(null)}
      />
    </div>
  );
};

export default Bookings;
