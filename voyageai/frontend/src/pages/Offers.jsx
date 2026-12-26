import { useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import toast from "react-hot-toast";
import { FiTag, FiCopy, FiArrowRight, FiStar } from "react-icons/fi";
import { useSeasonalTheme } from "../context/SeasonalThemeContext";
import * as tourService from "../services/tourService";
import TourCard from "../components/TourCard";
import Loader from "../components/Loader";
import AmbientTravelDecor from "../components/AmbientTravelDecor";
import useDocumentTitle from "../hooks/useDocumentTitle";

const Offers = () => {
  useDocumentTitle("Festive Travel Offers");
  const { currentTheme, isFestive } = useSeasonalTheme();
  const [tours, setTours] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await tourService.getTours({ limit: 6 });
        setTours(res.data || []);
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

  const copyCode = () => {
    navigator.clipboard.writeText(currentTheme.promoCode);
    toast.success(`Promo code ${currentTheme.promoCode} copied!`);
  };

  return (
    <div className="container-app py-8 relative">
      <AmbientTravelDecor />

      {/* Festive Hero Offer Card */}
      <div
        className={`card p-7 sm:p-10 bg-gradient-to-r ${currentTheme.accentGradient} text-white mb-8 relative overflow-hidden z-10 shadow-xl`}
      >
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider bg-white/20 backdrop-blur-sm px-3.5 py-1 rounded-full mb-3">
              <FiStar size={13} /> {currentTheme.name} Exclusive
            </span>
            <h1 className="text-3xl sm:text-4xl font-display font-bold">
              Save Flat {currentTheme.discountPercent}% on Indian Tours
            </h1>
            <p className="text-white/90 text-sm sm:text-base mt-2 max-w-xl">
              {currentTheme.bannerText}. Valid for limited festive departures across India.
            </p>
          </div>

          <div className="bg-white/15 backdrop-blur-md border border-white/25 rounded-2xl p-5 shrink-0 text-center">
            <p className="text-[11px] uppercase tracking-wider text-white/80 font-semibold">
              Seasonal Promo Code
            </p>
            <p className="font-display font-bold text-2xl tracking-widest mt-1">
              {currentTheme.promoCode}
            </p>
            <button
              type="button"
              onClick={copyCode}
              className="mt-3 w-full btn bg-white text-ink hover:bg-white/90 !py-2 !px-4 text-xs"
            >
              <FiCopy size={13} /> Copy Code
            </button>
          </div>
        </div>
      </div>

      {/* Eligible Festive Packages */}
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
          <div className="flex items-center gap-2">
            <FiTag className="text-coral-500" />
            <h2 className="font-display font-bold text-2xl text-ink">
              Festive Eligible Tour Packages
            </h2>
          </div>
          <Link to="/packages" className="btn-outline !py-2 !px-4 text-xs">
            View All Packages <FiArrowRight />
          </Link>
        </div>

        {loading ? (
          <Loader />
        ) : (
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
