import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { FiCalendar, FiUsers, FiX, FiMapPin, FiArrowRight } from "react-icons/fi";
import Loader from "../../components/Loader";
import EmptyState from "../../components/EmptyState";
import ConfirmModal from "../../components/ConfirmModal";
import AmbientTravelDecor from "../../components/AmbientTravelDecor";
import * as bookingService from "../../services/bookingService";
import { getErrorMessage } from "../../services/api";

const FALLBACK_IMG = "https://" + "unsplash.com";

const getSafeImg = (url) =>
  url && url.startsWith("https://") && !url.includes("localhost") ? url : FALLBACK_IMG;

const statusStyles = {
  pending: "bg-amber-50 text-amber-700 border border-amber-200/60",
  confirmed: "bg-emerald-50 text-emerald-700 border border-emerald-200/60",
  completed: "bg-ocean-50 text-ocean-700 border border-ocean-200/60",
  cancelled: "bg-ink/5 text-ink/45",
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
  const totalSpent = bookings
    .filter((b) => b.status !== "cancelled")
    .reduce((sum, b) => sum + Number(b.totalPrice || 0), 0);

  if (loading) return <Loader full />;

  return (
    <div className="space-y-6 relative">
      <AmbientTravelDecor />

      {/* Header + Spend Summary */}
      <div className="card p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
        <div>
          <h1 className="text-2xl font-display font-bold text-ink">My Bookings</h1>
          <p className="text-xs text-ink/50 mt-0.5">Track your tour vouchers, dates, and reservation status.</p>
        </div>
        <div className="flex items-center gap-4 bg-sand-50 px-4 py-2.5 rounded-xl border border-ink/5">
          <div>
            <p className="text-[10px] uppercase tracking-wider text-ink/45 font-semibold">Total Trips</p>
            <p className="font-display font-bold text-base text-ink">{bookings.length}</p>
          </div>
          <div className="h-7 w-px bg-ink/10" />
          <div>
            <p className="text-[10px] uppercase tracking-wider text-ink/45 font-semibold">Active Value</p>
            <p className="font-display font-bold text-base text-ocean-700">₹{totalSpent.toLocaleString("en-IN")}</p>
          </div>
        </div>
      </div>

      {/* Status Filter Pills */}
      <div className="flex flex-wrap gap-2 relative z-10">
        {["all", "pending", "confirmed", "completed", "cancelled"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold capitalize transition-colors ${
              filter === f ? "bg-coral-500 text-white shadow-sm" : "bg-white text-ink/60 hover:text-ink border border-ink/5"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="relative z-10">
          <EmptyState
            title="No bookings in this view"
            message="Explore our handpicked Indian tour packages and reserve your next trip."
            action={<Link to="/packages" className="btn-primary">Browse Tours <FiArrowRight /></Link>}
          />
        </div>
      ) : (
        <div className="space-y-4 relative z-10">
          {filtered.map((b) => {
            const rawName = (b.tour?.destination?.name || "").trim();
            const cityFromTitle = (b.tour?.title || "").split(" ")[0];
            const locText = rawName ? `${rawName}, India` : cityFromTitle ? `${cityFromTitle}, India` : "India";

            return (
              <div key={b._id} className="card p-4 sm:p-5 flex flex-col sm:flex-row gap-4 sm:items-center border border-ink/5 hover:border-coral-500/25 transition-colors">
                <img
                  src={getSafeImg(b.tour?.coverImage)}
                  alt={b.tour?.title || "Tour"}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = FALLBACK_IMG;
                  }}
                  className="w-full sm:w-32 h-28 rounded-xl object-cover shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2.5 mb-1.5 flex-wrap">
                    <Link to={b.tour?.slug ? `/packages/${b.tour.slug}` : "/packages"} className="font-display font-bold text-base text-ink hover:text-coral-600 transition-colors">
                      {b.tour?.title}
                    </Link>
                    <span className={`badge capitalize text-[11px] font-semibold ${statusStyles[b.status]}`}>{b.status}</span>
                  </div>
                  <p className="text-xs text-ink/55 mb-2.5 flex items-center gap-1">
                    <FiMapPin size={12} className="text-coral-500" /> {locText}
                  </p>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-ink/60 bg-sand-50/80 px-3 py-1.5 rounded-lg w-fit">
                    <span className="flex items-center gap-1.5 font-medium">
                      <FiCalendar className="text-ocean-700" />
                      {new Date(b.travelDate).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                    </span>
                    <span className="text-ink/25">•</span>
                    <span className="flex items-center gap-1.5 font-medium">
                      <FiUsers className="text-ocean-700" />
                      {b.numOfTravelers} traveler{b.numOfTravelers > 1 ? "s" : ""}
                    </span>
                  </div>
                </div>
                <div className="sm:text-right shrink-0 flex sm:flex-col items-center sm:items-end justify-between border-t sm:border-t-0 pt-3 sm:pt-0 border-ink/5">
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-ink/40 font-semibold">Total Paid</p>
                    <p className="font-display font-bold text-xl text-ocean-700 sm:mb-2">
                      ₹{Number(b.totalPrice || 0).toLocaleString("en-IN")}
                    </p>
                  </div>
                  {(b.status === "pending" || b.status === "confirmed") && (
                    <button onClick={() => setCancelTarget(b)} className="text-xs font-semibold text-coral-600 hover:bg-coral-50 px-2.5 py-1 rounded-lg flex items-center gap-1 transition-colors">
                      <FiX size={13} /> Cancel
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
