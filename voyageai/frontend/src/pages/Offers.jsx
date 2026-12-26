import { useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import toast from "react-hot-toast";
import { FiTag, FiCopy, FiArrowRight, FiStar, FiUsers, FiCalendar } from "react-icons/fi";
import { useSeasonalTheme } from "../context/SeasonalThemeContext";
import * as tourService from "../services/tourService";
import * as destinationService from "../services/destinationService";
import DestinationCard from "../components/DestinationCard";
import TourCard from "../components/TourCard";
import Loader from "../components/Loader";
import AmbientTravelDecor from "../components/AmbientTravelDecor";
import useDocumentTitle from "../hooks/useDocumentTitle";

const Offers = () => {
  useDocumentTitle("Festive & Seasonal Offers");
  const { currentTheme, isFestive, activeOffers } = useSeasonalTheme();
  const [destinations, setDestinations] = useState([]);
  const [tours, setTours] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [destRes, tourRes] = await Promise.all([
          destinationService.getDestinations({ limit: 8 }),
          tourService.getTours({ limit: 6 }),
        ]);
        setDestinations(destRes.data || []);
        setTours(tourRes.data || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (!isFestive) {
    return <Navigate to="/packages" replace />;
  }

  const copyCode = (code) => {
    navigator.clipboard.writeText(code);
    toast.success(`Promo code ${code} copied!`);
  };

  return (
    <div className="container-app py-8 relative space-y-10">
      <AmbientTravelDecor />

      {/* Active Theme Greeting & Main Offer Hero */}
      {currentTheme.isFestive && (
        <div
          style={{ background: currentTheme.colors.bannerBg }}
          className="card p-7 sm:p-10 text-white relative overflow-hidden z-10 shadow-xl border-0"
        >
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider bg-white/20 backdrop-blur-sm px-3.5 py-1 rounded-full mb-3">
                <FiStar size={13} /> {currentTheme.name}
              </span>
              <h1 className="text-2xl sm:text-4xl font-display font-bold leading-tight">
                {currentTheme.wish}
              </h1>
              <p className="text-white/90 text-sm sm:text-base mt-2 max-w-2xl">
                {currentTheme.subtitle}. Apply at checkout for instant savings across Solo, Couple, and Family bookings.
              </p>
            </div>

            <div className="bg-white/15 backdrop-blur-md border border-white/25 rounded-2xl p-5 shrink-0 text-center min-w-[210px]">
              <p className="text-[11px] uppercase tracking-wider text-white/80 font-semibold">
                Season Promo Code
              </p>
              <p className="font-display font-bold text-2xl tracking-widest mt-1">
                {currentTheme.promoCode}
              </p>
              <p className="text-xs text-amber-200 font-semibold mt-0.5">
                Save {currentTheme.discountPercent}% – {currentTheme.discountPercent + 5}%
              </p>
              <button
                type="button"
                onClick={() => copyCode(currentTheme.promoCode)}
                className="mt-3 w-full btn bg-white text-ink hover:bg-white/90 !py-2 !px-4 text-xs"
              >
                <FiCopy size={13} /> Copy Code
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Admin-Created Active Offers & Solo / Couple / Family Category Breakdown */}
      {activeOffers.length > 0 && (
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-5">
            <FiTag style={{ color: "var(--theme-primary)" }} size={20} />
            <h2 className="font-display font-bold text-2xl text-ink">
              Live Promotional Offers &amp; Group Discounts
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {activeOffers.map((offer) => (
              <div key={offer._id} className="card p-6 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span
                      style={{ backgroundColor: "var(--theme-primary)" }}
                      className="badge text-white font-bold text-[11px]"
                    >
                      {offer.promoLabel} •{" "}
                      {offer.discountType === "fixed"
                        ? `₹${offer.discountValue} OFF`
                        : `${offer.discountValue}% OFF`}
                    </span>
                    <span className="text-[11px] text-ink/50 flex items-center gap-1">
                      <FiCalendar size={12} /> Valid till{" "}
                      {new Date(offer.expiryDate).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-xl text-ink">{offer.title}</h3>
                  <p className="text-sm text-ink/65 mt-1.5 leading-relaxed">{offer.description}</p>

                  {/* Customer Category Pricing Tiers (Solo / Couple / Family) */}
                  <div className="grid grid-cols-3 gap-2.5 mt-4 pt-4 border-t border-ink/5">
                    <div className="p-2.5 rounded-xl bg-sand-50 text-center">
                      <p className="text-[10px] font-bold uppercase text-ink/45 flex items-center justify-center gap-1">
                        <FiUsers size={11} /> Solo
                      </p>
                      <p className="font-display font-bold text-sm text-ink mt-0.5">
                        {offer.categoryDiscounts?.solo || offer.discountValue}
                        {offer.discountType === "fixed" ? "₹ OFF" : "% OFF"}
                      </p>
                    </div>
                    <div className="p-2.5 rounded-xl bg-sand-50 text-center">
                      <p className="text-[10px] font-bold uppercase text-ink/45 flex items-center justify-center gap-1">
                        <FiUsers size={11} /> Couple
                      </p>
                      <p className="font-display font-bold text-sm text-ink mt-0.5">
                        {offer.categoryDiscounts?.couple || offer.discountValue}
                        {offer.discountType === "fixed" ? "₹ OFF" : "% OFF"}
                      </p>
                    </div>
                    <div className="p-2.5 rounded-xl bg-sand-50 text-center">
                      <p className="text-[10px] font-bold uppercase text-ink/45 flex items-center justify-center gap-1">
                        <FiUsers size={11} /> Family
                      </p>
                      <p className="font-display font-bold text-sm text-ink mt-0.5">
                        {offer.categoryDiscounts?.family || offer.discountValue}
                        {offer.discountType === "fixed" ? "₹ OFF" : "% OFF"}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-ink/5 flex items-center justify-between gap-3">
                  <span className="text-xs font-bold text-ink/70">
                    Code: <span className="font-mono text-coral-600">{offer.promoCode}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => copyCode(offer.promoCode)}
                    className="btn-outline !py-1.5 !px-3.5 text-xs"
                  >
                    <FiCopy size={12} /> Copy Code
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Discounted Destinations */}
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
          <div>
            <span className="section-eyebrow">Special Seasonal Rates</span>
            <h2 className="font-display font-bold text-2xl text-ink mt-1">
              Highlighted Offer Destinations
            </h2>
          </div>
          <Link to="/destinations" className="btn-outline !py-2 !px-4 text-xs">
            All Destinations <FiArrowRight />
          </Link>
        </div>

        {loading ? (
          <Loader />
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {destinations.slice(0, 4).map((d) => (
              <DestinationCard key={d._id} destination={d} />
            ))}
          </div>
        )}
      </div>

      {/* Eligible Tour Packages */}
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
          <div>
            <span className="section-eyebrow">Limited-Time Packages</span>
            <h2 className="font-display font-bold text-2xl text-ink mt-1">
              Bookable Holiday Packages
            </h2>
          </div>
          <Link to="/packages" className="btn-outline !py-2 !px-4 text-xs">
            All Packages <FiArrowRight />
          </Link>
        </div>

        {!loading && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {tours.map((tour) => (
              <TourCard key={tour._id} tour={tour} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Offers;
