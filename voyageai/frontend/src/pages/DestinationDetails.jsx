import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { FiMapPin, FiCalendar, FiStar, FiUsers } from "react-icons/fi";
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
    <div className="relative z-10">
      <div className="relative h-[50vh] min-h-[380px]">
        <img
          src={heroImg}
          alt={destination.name}
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = DEFAULT_TRAVEL_IMAGE;
          }}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 container-app pb-10 text-white">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <p className="flex items-center gap-1.5 text-white/85 text-sm font-semibold">
              <FiMapPin /> {destination.country} · {destination.continent}
            </p>
            {offer && (
              <span
                style={{ backgroundColor: "var(--theme-primary)" }}
                className="inline-flex items-center gap-1 text-white text-xs font-bold px-3 py-0.5 rounded-full shadow-md"
              >
                <FiStar size={11} /> {offer.label} ({offer.code})
              </span>
            )}
          </div>
          <h1 className="text-4xl sm:text-5xl font-display font-bold mb-3">{destination.name}</h1>
          <div className="inline-flex items-center bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-full shadow-md">
            <RatingStars rating={destination.rating} reviews={destination.numReviews} />
          </div>
        </div>
      </div>

      <div className="container-app py-12 grid lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2 card bg-white/95 backdrop-blur-md p-6 sm:p-8 shadow-xl border border-ink/10">
          <h2 className="text-2xl font-display font-bold text-ink mb-4">About {destination.name}</h2>
          <p className="text-ink/75 leading-relaxed whitespace-pre-line">{destination.description}</p>

          {destination.popularAttractions?.length > 0 && (
            <div className="mt-8 pt-6 border-t border-ink/10">
              <h3 className="font-display font-semibold text-lg text-ink mb-3">Popular attractions</h3>
              <div className="flex flex-wrap gap-2">
                {destination.popularAttractions.map((a) => (
                  <span key={a} className="badge bg-ocean-50 text-ocean-800 border border-ocean-100">
                    {a}
                  </span>
                ))}
              </div>
            </div>
          )}

          {destination.tags?.length > 0 && (
            <div className="mt-6 pt-6 border-t border-ink/10">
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

        <div>
          <div className="card bg-white/95 backdrop-blur-md p-6 sticky top-24 shadow-xl border border-ink/10">
            <h3 className="font-display font-semibold text-lg text-ink mb-4">Quick facts</h3>
            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <FiCalendar className="text-coral-500 mt-0.5 shrink-0" />
                <div>
                  <p className="text-ink/50">Best time to visit</p>
                  <p className="font-semibold text-ink">{destination.bestTimeToVisit || "Year-round"}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-coral-500 font-bold text-base leading-none mt-0.5 shrink-0">₹</span>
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
                    <p className="font-bold text-ink">{offer.categoryDiscounts?.solo || offer.discountValue}%</p>
                  </div>
                  <div className="bg-white rounded-lg p-1.5 border border-ink/5">
                    <p className="text-[10px] text-ink/50">Couple</p>
                    <p className="font-bold text-ink">{offer.categoryDiscounts?.couple || offer.discountValue}%</p>
                  </div>
                  <div className="bg-white rounded-lg p-1.5 border border-ink/5">
                    <p className="text-[10px] text-ink/50">Family</p>
                    <p className="font-bold text-ink">{offer.categoryDiscounts?.family || offer.discountValue}%</p>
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

      <div id="destination-tours" className="container-app pb-24 scroll-mt-24">
        <div className="card bg-white/95 backdrop-blur-md p-6 sm:p-8 shadow-xl border border-ink/10">
          <h2 className="text-2xl font-display font-bold text-ink mb-6">
            Available Tours in {destination.name} ({tours.length})
          </h2>
          {tours.length === 0 ? (
            <EmptyState title="No tours available yet" message="Check back soon for new packages in this destination." />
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
