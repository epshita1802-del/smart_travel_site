import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { FiMapPin, FiCalendar, FiStar, FiUsers, FiArrowLeft } from "react-icons/fi";
import RatingStars from "../components/RatingStars";
import TourCard from "../components/TourCard";
import Loader from "../components/Loader";
import EmptyState from "../components/EmptyState";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { getTravelImage, DEFAULT_TRAVEL_IMAGE } from "../utils/getTravelImage";
import { useSeasonalTheme } from "../context/SeasonalThemeContext";
import * as destinationService from "../services/destinationService";

const DestinationDetails = () => {
  const { slug } = useParams();
  const [destination, setDestination] = useState(null);
  const [tours, setTours] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { getDestinationOffer } = useSeasonalTheme();

  useDocumentTitle(destination?.name);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const data = await destinationService.getDestinationBySlug(slug);
        setDestination(data.destination);
        setTours(data.tours || []);
      } catch (err) {
        setError("Destination not found");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [slug]);

  if (loading) return <Loader full />;
  if (error || !destination) return <EmptyState title="Destination not found" />;

  const heroImg = getTravelImage(destination.coverImage, destination.name);
  const offer = getDestinationOffer(destination._id);
  const baseBudget = Number(destination.averageBudget || 0);
  const discountedBudget =
    offer && baseBudget > 0
      ? offer.discountType === "fixed"
        ? Math.max(0, baseBudget - offer.discountValue)
        : Math.round(baseBudget * (1 - offer.discountValue / 100))
      : baseBudget;

  return (
    <div className="relative z-10 container-app py-8 space-y-6">
      <Link
        to="/destinations"
        className="inline-flex items-center gap-2 text-sm font-semibold text-ink/75 hover:text-ink bg-white/95 backdrop-blur-md px-4 py-2 rounded-full shadow-sm border border-ink/10"
      >
        <FiArrowLeft size={15} /> Back to Destinations
      </Link>

      {/* Main Content + Quick Facts Sidebar */}
      <div className="grid lg:grid-cols-3 gap-8 items-start">
        {/* Left Column: Compact Framed Picture + Dedicated Full-Details Div Underneath */}
        <div className="lg:col-span-2 space-y-6">
          {/* 1. Compact Framed Picture (Inset from sides, not edge-to-edge) */}
          <div className="card bg-white/95 backdrop-blur-md p-3 sm:p-4 shadow-xl border border-ink/10">
            <div className="relative h-[220px] sm:h-[290px] w-full rounded-2xl overflow-hidden">
              <img
                src={heroImg}
                alt={destination.name}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = DEFAULT_TRAVEL_IMAGE;
                }}
                className="w-full h-full object-cover"
              />
              {offer && (
                <span
                  style={{ backgroundColor: "var(--theme-primary)" }}
                  className="absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 text-white text-xs font-bold px-3.5 py-1.5 rounded-full shadow-lg"
                >
                  <FiStar size={12} /> {offer.label} ({offer.code})
                </span>
              )}
            </div>
          </div>

          {/* 2. Dedicated Info Div Underneath the Picture for All Details */}
          <div className="card bg-white/95 backdrop-blur-md p-6 sm:p-8 shadow-xl border border-ink/10 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-ink/10">
              <div>
                <p className="flex items-center gap-1.5 text-ink/60 text-xs sm:text-sm font-semibold mb-1">
                  <FiMapPin className="text-coral-500" /> {destination.country} · {destination.continent}
                </p>
                <h1 className="text-3xl sm:text-4xl font-display font-bold text-ink">
                  {destination.name}
                </h1>
              </div>

              <div className="inline-flex items-center bg-sand-50 border border-ink/10 px-4 py-2 rounded-full self-start sm:self-center">
                <RatingStars rating={destination.rating} reviews={destination.numReviews} />
              </div>
            </div>

            <div>
              <h2 className="text-xl font-display font-bold text-ink mb-3">
                About {destination.name}
              </h2>
              <p className="text-ink/75 leading-relaxed whitespace-pre-line">
                {destination.description}
              </p>
            </div>

            {destination.popularAttractions?.length > 0 && (
              <div className="pt-6 border-t border-ink/10">
                <h3 className="font-display font-semibold text-lg text-ink mb-3">
                  Popular attractions
                </h3>
                <div className="flex flex-wrap gap-2">
                  {destination.popularAttractions.map((a) => (
                    <span
                      key={a}
                      className="badge bg-ocean-50 text-ocean-800 border border-ocean-100"
                    >
                      {a}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {destination.tags?.length > 0 && (
              <div className="pt-6 border-t border-ink/10">
                <h3 className="font-display font-semibold text-lg text-ink mb-3 flex items-center gap-2">
                  <FiStar className="text-coral-500" /> Highlights &amp; Tags
                </h3>
                <div className="flex flex-wrap gap-2">
                  {destination.tags.map((t) => (
                    <span key={t} className="badge bg-coral-50 text-coral-700 capitalize">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Sticky Quick Facts & Group Savings */}
        <div>
          <div className="card bg-white/95 backdrop-blur-md p-6 sticky top-24 shadow-xl border border-ink/10">
            <h3 className="font-display font-semibold text-lg text-ink mb-4">Quick facts</h3>
            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <FiCalendar className="text-coral-500 mt-0.5 shrink-0" />
                <div>
                  <p className="text-ink/50">Best time to visit</p>
                  <p className="font-semibold text-ink">
                    {destination.bestTimeToVisit || "Year-round"}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-coral-500 font-bold text-base leading-none mt-0.5 shrink-0">
                  ₹
                </span>
                <div>
                  <p className="text-ink/50">Average trip budget</p>
                  {offer && discountedBudget < baseBudget ? (
                    <div className="flex items-center gap-2">
                      <span className="line-through text-ink/45 text-xs">
                        ₹{baseBudget.toLocaleString("en-IN")}
                      </span>
                      <span className="font-bold text-base text-coral-600">
                        ₹{discountedBudget.toLocaleString("en-IN")}
                      </span>
                    </div>
                  ) : (
                    <p className="font-semibold text-ink">
                      ₹{baseBudget ? baseBudget.toLocaleString("en-IN") : "N/A"}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {offer && (
              <div className="mt-5 p-3.5 rounded-xl bg-sand-50 border border-ink/10 text-xs space-y-1.5">
                <p className="font-bold text-ink flex items-center gap-1.5">
                  <FiUsers className="text-coral-500" /> Group Savings (Code: {offer.code})
                </p>
                <div className="grid grid-cols-3 gap-1.5 text-center pt-1">
                  <div className="bg-white rounded-lg p-1.5 border border-ink/5">
                    <p className="text-[10px] text-ink/50">Solo</p>
                    <p className="font-bold text-ink">
                      {offer.categoryDiscounts?.solo || offer.discountValue}%
                    </p>
                  </div>
                  <div className="bg-white rounded-lg p-1.5 border border-ink/5">
                    <p className="text-[10px] text-ink/50">Couple</p>
                    <p className="font-bold text-ink">
                      {offer.categoryDiscounts?.couple || offer.discountValue}%
                    </p>
                  </div>
                  <div className="bg-white rounded-lg p-1.5 border border-ink/5">
                    <p className="text-[10px] text-ink/50">Family</p>
                    <p className="font-bold text-ink">
                      {offer.categoryDiscounts?.family || offer.discountValue}%
                    </p>
                  </div>
                </div>
              </div>
            )}

            <Link to="/ai-planner" className="btn-primary w-full mt-6">
              Plan with AI
            </Link>
            <a href="#destination-tours" className="btn-outline w-full mt-3">
              Browse Tours
            </a>
          </div>
        </div>
      </div>

      {/* Available Tours Section */}
      <div id="destination-tours" className="pb-16 scroll-mt-24">
        <div className="card bg-white/95 backdrop-blur-md p-6 sm:p-8 shadow-xl border border-ink/10">
          <h2 className="text-2xl font-display font-bold text-ink mb-6">
            Available Tours in {destination.name} ({tours.length})
          </h2>
          {tours.length === 0 ? (
            <EmptyState
              title="No tours available yet"
              message="Check back soon for new packages in this destination."
            />
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {tours.map((t) => (
                <TourCard key={t._id} tour={{ ...t, destination }} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DestinationDetails;
