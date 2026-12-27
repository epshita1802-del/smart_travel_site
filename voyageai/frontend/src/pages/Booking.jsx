import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { FiCalendar, FiUsers, FiPhone, FiMessageSquare, FiStar, FiCheck } from "react-icons/fi";
import toast from "react-hot-toast";
import Loader from "../components/Loader";
import EmptyState from "../components/EmptyState";
import FakePaymentModal from "../components/FakePaymentModal";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { useAuth } from "../context/AuthContext";
import { useSeasonalTheme } from "../context/SeasonalThemeContext";
import { getTravelImage, DEFAULT_TRAVEL_IMAGE } from "../utils/getTravelImage";
import * as tourService from "../services/tourService";
import * as bookingService from "../services/bookingService";
import { getErrorMessage } from "../services/api";

const Booking = () => {
  const { slug } = useParams();
  const { user } = useAuth();
  const { currentTheme, activeOffers, getDestinationOffer } = useSeasonalTheme();
  const navigate = useNavigate();
  useDocumentTitle("Book Tour");

  const [tour, setTour] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [paymentOpen, setPaymentOpen] = useState(false);
  const [error, setError] = useState("");

  const [travelerCategory, setTravelerCategory] = useState("solo");
  const [promoInput, setPromoInput] = useState("");
  const [appliedOffer, setAppliedOffer] = useState(null);

  const [form, setForm] = useState({
    travelDate: "",
    numOfTravelers: 1,
    contactPhone: user?.phone || "",
    specialRequests: "",
  });

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const data = await tourService.getTourBySlug(slug);
        setTour(data.tour);
      } catch (err) {
        setError("Tour not found");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [slug]);

  useEffect(() => {
    const count = Number(form.numOfTravelers || 1);
    if (count === 1) setTravelerCategory("solo");
    else if (count === 2) setTravelerCategory("couple");
    else setTravelerCategory("family");
  }, [form.numOfTravelers]);

  useEffect(() => {
    if (!tour) return;
    const destId = tour.destination?._id || tour.destination;
    const defaultOffer = getDestinationOffer(destId);
    if (defaultOffer) {
      setAppliedOffer(defaultOffer);
      setPromoInput(defaultOffer.code || "");
    }
  }, [tour, getDestinationOffer]);

  const handleApplyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    if (!code) {
      setAppliedOffer(null);
      toast("Promo code cleared");
      return;
    }

    const now = new Date();
    const matchedDb = activeOffers.find(
      (o) =>
        o.isActive &&
        o.promoCode?.toUpperCase() === code &&
        new Date(o.expiryDate) >= now &&
        new Date(o.startDate) <= now
    );

    if (matchedDb) {
      setAppliedOffer({
        label: matchedDb.promoLabel || matchedDb.title,
        code: matchedDb.promoCode,
        discountType: matchedDb.discountType,
        discountValue: matchedDb.discountValue,
        categoryDiscounts: matchedDb.categoryDiscounts || { solo: 0, couple: 0, family: 0 },
      });
      toast.success(`Promo code ${code} applied!`);
      return;
    }

    if (currentTheme?.isFestive && currentTheme.promoCode?.toUpperCase() === code) {
      setAppliedOffer({
        label: currentTheme.badgeLabel || "Festival Offer",
        code: currentTheme.promoCode,
        discountType: "percentage",
        discountValue: currentTheme.discountPercent,
        categoryDiscounts: {
          solo: currentTheme.discountPercent,
          couple: currentTheme.discountPercent + 3,
          family: currentTheme.discountPercent + 5,
        },
      });
      toast.success(`Festival code ${code} applied!`);
      return;
    }

    toast.error("Invalid or expired promo code");
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  if (loading) return <Loader full />;
  if (error || !tour) return <EmptyState title="Tour not found" />;

  const unitPrice = Number(tour.discountPrice > 0 ? tour.discountPrice : tour.price);
  const travelers = Number(form.numOfTravelers || 1);
  const subtotal = unitPrice * travelers;

  let appliedRate = 0;
  let discountAmount = 0;
  if (appliedOffer) {
    const catRate = Number(appliedOffer.categoryDiscounts?.[travelerCategory] || 0);
    appliedRate = catRate > 0 ? catRate : Number(appliedOffer.discountValue || 0);

    if (appliedOffer.discountType === "fixed") {
      discountAmount = Math.min(subtotal, appliedRate);
    } else {
      discountAmount = Math.round((subtotal * appliedRate) / 100);
    }
  }

  const finalTotal = Math.max(0, subtotal - discountAmount);
  const minDate = new Date().toISOString().split("T")[0];
  const summaryImg = getTravelImage(
    tour.coverImage,
    `${tour.title} ${tour.destination?.name || ""}`
  );

  const handleOpenPayment = (e) => {
    e.preventDefault();
    setPaymentOpen(true);
  };

  const handlePaymentComplete = async ({ paymentStatus, paymentMethod }) => {
    setPaymentOpen(false);
    setSubmitting(true);
    try {
      await bookingService.createBooking({
        tourId: tour._id,
        ...form,
        numOfTravelers: travelers,
        travelerCategory,
        promoCode: appliedOffer?.code || "",
        discountAmount,
        totalPrice: finalTotal,
        paymentStatus,
        paymentMethod,
      });
      toast.success(
        paymentStatus === "paid"
          ? "Payment verified & booking confirmed!"
          : "Booking reserved! Check your dashboard."
      );
      navigate("/dashboard/bookings");
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container-app py-12 grid lg:grid-cols-3 gap-8 items-start relative z-10">
      <FakePaymentModal
        isOpen={paymentOpen}
        onClose={() => setPaymentOpen(false)}
        amount={finalTotal}
        tourTitle={tour.title}
        onSuccess={handlePaymentComplete}
      />

      <form
        onSubmit={handleOpenPayment}
        className="lg:col-span-2 card bg-white/95 backdrop-blur-md p-6 sm:p-8 shadow-xl border border-ink/10"
      >
        <h1 className="text-2xl font-display font-bold text-ink mb-1">Complete your booking</h1>
        <p className="text-ink/55 text-sm mb-6">{tour.title}</p>

        {/* Solo / Couple / Family Group Selector */}
        <div className="mb-6">
          <label className="label">Booking Category (Group Discount Tier)</label>
          <div className="grid grid-cols-3 gap-3">
            {[
              { id: "solo", title: "Solo", sub: "1 Traveler" },
              { id: "couple", title: "Couple", sub: "2 Travelers" },
              { id: "family", title: "Family", sub: "3+ Group" },
            ].map((cat) => {
              const active = travelerCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setTravelerCategory(cat.id)}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    active
                      ? "border-coral-500 bg-coral-50/60 shadow-sm"
                      : "border-ink/10 bg-white hover:border-ink/25"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display font-bold text-sm text-ink">{cat.title}</span>
                    {active && <FiCheck className="text-coral-600" size={14} />}
                  </div>
                  <p className="text-[11px] text-ink/50 mt-0.5">{cat.sub}</p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label className="label">
              <FiCalendar className="inline mr-1" /> Travel date
            </label>
            <input
              type="date"
              name="travelDate"
              min={minDate}
              value={form.travelDate}
              onChange={handleChange}
              required
              className="input-field"
            />
          </div>
          <div>
            <label className="label">
              <FiUsers className="inline mr-1" /> Number of travelers
            </label>
            <input
              type="number"
              name="numOfTravelers"
              min={1}
              max={tour.maxGroupSize}
              value={form.numOfTravelers}
              onChange={handleChange}
              required
              className="input-field"
            />
          </div>
        </div>

        {/* Promo Code Input */}
        <div className="mt-5">
          <label className="label">
            <FiStar className="inline mr-1 text-coral-500" /> Festive / Group Promo Code
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={promoInput}
              onChange={(e) => setPromoInput(e.target.value.toUpperCase())}
              placeholder="e.g. DIWALI25, LOHRI20, XMAS25"
              className="input-field uppercase font-mono"
            />
            <button
              type="button"
              onClick={handleApplyPromo}
              className="btn-outline shrink-0 !px-5"
            >
              Apply
            </button>
          </div>
          {appliedOffer && (
            <p className="text-xs text-emerald-700 font-semibold mt-1.5 flex items-center gap-1">
              <FiCheck size={13} /> {appliedOffer.label} ({appliedOffer.code}) applied —{" "}
              {appliedOffer.discountType === "fixed"
                ? `₹${appliedRate.toLocaleString("en-IN")} OFF`
                : `${appliedRate}% OFF for ${travelerCategory.toUpperCase()}`}
            </p>
          )}
        </div>

        <div className="mt-5">
          <label className="label">
            <FiPhone className="inline mr-1" /> Contact phone
          </label>
          <input
            type="tel"
            name="contactPhone"
            value={form.contactPhone}
            onChange={handleChange}
            required
            placeholder="+91 98765 43210"
            className="input-field"
          />
        </div>

        <div className="mt-5">
          <label className="label">
            <FiMessageSquare className="inline mr-1" /> Special requests (optional)
          </label>
          <textarea
            name="specialRequests"
            value={form.specialRequests}
            onChange={handleChange}
            rows={3}
            placeholder="Dietary restrictions, accessibility needs, celebration occasions..."
            className="input-field resize-none"
          />
        </div>

        <button type="submit" disabled={submitting} className="btn-primary w-full mt-8">
          {submitting
            ? "Finalizing booking..."
            : `Proceed to Pay • ₹${finalTotal.toLocaleString("en-IN")}`}
        </button>
      </form>

      <div>
        <div className="card bg-white/95 backdrop-blur-md overflow-hidden sticky top-24 shadow-xl border border-ink/10">
          <img
            src={summaryImg}
            alt={tour.title}
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = DEFAULT_TRAVEL_IMAGE;
            }}
            className="w-full h-44 object-cover"
          />
          <div className="p-6">
            <h3 className="font-display font-semibold text-lg text-ink mb-4">{tour.title}</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-ink/55">Price per person</span>
                <span className="font-semibold text-ink">₹{unitPrice.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-ink/55">Travelers ({travelerCategory})</span>
                <span className="font-semibold text-ink">{travelers}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-ink/55">Subtotal</span>
                <span className="font-semibold text-ink">₹{subtotal.toLocaleString("en-IN")}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-700 font-semibold">
                  <span>Offer Discount ({appliedOffer?.code})</span>
                  <span>-₹{discountAmount.toLocaleString("en-IN")}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-ink/55">Duration</span>
                <span className="font-semibold text-ink">{tour.duration} days</span>
              </div>
              <hr className="border-ink/10" />
              <div className="flex justify-between text-base items-center">
                <span className="font-semibold text-ink">Total Payable</span>
                <span className="font-display font-bold text-xl text-ocean-700">
                  ₹{finalTotal.toLocaleString("en-IN")}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;
