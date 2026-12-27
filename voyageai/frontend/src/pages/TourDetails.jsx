import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  FiClock, FiUsers, FiTrendingUp, FiCheck, FiX, FiCalendar, FiHeart, FiStar, FiArrowLeft, FiMapPin,
} from "react-icons/fi";
import RatingStars from "../components/RatingStars";
import Loader from "../components/Loader";
import EmptyState from "../components/EmptyState";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { useAuth } from "../context/AuthContext";
import { useSeasonalTheme } from "../context/SeasonalThemeContext";
import { getTravelImage, DEFAULT_TRAVEL_IMAGE } from "../utils/getTravelImage";
import * as tourService from "../services/tourService";
import * as userService from "../services/userService";
import * as reviewService from "../services/reviewService";
import { getErrorMessage } from "../services/api";
import toast from "react-hot-toast";

const getUpcomingDates = (startDates = []) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const future = (startDates || [])
    .map((d) => new Date(d))
    .filter((d) => !Number.isNaN(d.getTime()) && d >= today)
    .sort((a, b) => a - b);

  if (future.length > 0) return future.slice(0, 3);

  // Fallback: next 3 upcoming departures (7, 14, and 21 days from today)
  return [7, 14, 21].map((offset) => {
    const next = new Date(today);
    next.setDate(today.getDate() + offset);
    return next;
  });
};

const TourDetails = () => {
  const { slug } = useParams();
  const { isAuthenticated } = useAuth();
  const { getDestinationOffer } = useSeasonalTheme();
  const [tour, setTour] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("overview");
  const [reviewRating, setReviewRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [reviewComment, setReviewComment] = useState("");
  const [submittingReview, setSubmittingReview] = useState(false);

  useDocumentTitle(tour?.title);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const data = await tourService.getTourBySlug(slug);
        setTour(data.tour);
        setReviews(data.reviews || []);
      } catch (err) {
        setError("Tour not found");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [slug]);

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (reviewRating === 0) {
      toast.error("Please select a star rating");
      return;
    }
    setSubmittingReview(true);
    try {
      const newReview = await reviewService.createReview({
        tourId: tour._id,
        rating: reviewRating,
        comment: reviewComment,
      });
      setReviews([newReview, ...reviews]);
      setReviewRating(0);
      setReviewComment("");
      toast.success("Review submitted — thank you!");
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setSubmittingReview(false);
    }
  };

  const handleFavorite = async () => {
    if (!isAuthenticated) {
      toast.error("Please log in to save favorites");
      return;
    }
    try {
      await userService.toggleFavorite(tour._id);
      toast.success("Favorites updated");
    } catch {
      toast.error("Could not update favorites");
    }
  };

  if (loading) return <Loader full />;
  if (error || !tour) return <EmptyState title="Tour not found" />;

  const heroImg = getTravelImage(
    tour.coverImage,
    `${tour.title} ${tour.destination?.name || ""}`
  );

  const basePrice = Number(tour.discountPrice > 0 ? tour.discountPrice : tour.price);
  const destId = tour.destination?._id || tour.destination;
  const offer = getDestinationOffer(destId);

  const festivePrice =
    offer && basePrice > 0
      ? offer.discountType === "fixed"
        ? Math.max(0, basePrice - offer.discountValue)
        : Math.round(basePrice * (1 - offer.discountValue / 100))
      : basePrice;

  const upcomingDates = getUpcomingDates(tour.startDates);

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "itinerary", label: "Itinerary" },
    { id: "inclusions", label: "Inclusions" },
    { id: "reviews", label: `Reviews (${reviews.length})` },
  ];

  return (
    <div className="relative z-10 container-app py-8 space-y-6">
      <Link
        to="/packages"
        className="inline-flex items-center gap-2 text-sm font-semibold text-ink/80 hover:text-ink bg-white/95 backdrop-blur-md px-4 py-2 rounded-full shadow-sm border border-ink/10"
      >
        <FiArrowLeft size={15} /> Back to Packages
      </Link>

      <div className="grid lg:grid-cols-3 gap-8 items-start">
        {/* Single Unified Card: Picture + Title + Rating + Details Together */}
        <div className="lg:col-span-2 card bg-white/95 backdrop-blur-md overflow-hidden shadow-xl border border-ink/10">
          <div className="relative h-[220px] sm:h-[260px] w-full overflow-hidden">
            <img
              src={heroImg}
              alt={tour.title}
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = DEFAULT_TRAVEL_IMAGE;
              }}
              className="w-full h-full object-cover"
            />
            {offer && (
              <span
                style={{ backgroundColor: "var(--theme-primary)" }}
                className="absolute top-4 right-4 inline-flex items-center gap-1.5 text-white text-xs font-bold px-3.5 py-1.5 rounded-full shadow-lg"
              >
                <FiStar size={12} /> {offer.label} ({offer.code})
              </span>
            )}
          </div>

          <div className="p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-ink/10 mb-5">
              <div>
                <p className="flex items-center gap-1.5 text-ink/60 text-xs sm:text-sm font-semibold mb-1">
                  <FiMapPin className="text-coral-500" /> {tour.destination?.name},{" "}
                  {tour.destination?.country}
                </p>
                <h1 className="text-2xl sm:text-3xl font-display font-bold text-ink">
                  {tour.title}
                </h1>
              </div>

              <div className="inline-flex items-center bg-sand-50 border border-ink/10 px-4 py-2 rounded-full self-start sm:self-center shrink-0">
                <RatingStars rating={tour.rating} reviews={tour.numReviews} />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-5 pb-5 border-b border-ink/10 mb-6">
              <div className="flex items-center gap-2 text-sm font-medium text-ink">
                <FiClock className="text-coral-500" /> {tour.duration} days
              </div>
              <div className="flex items-center gap-2 text-sm font-medium text-ink">
                <FiUsers className="text-coral-500" /> Max {tour.maxGroupSize} people
              </div>
              <div className="flex items-center gap-2 text-sm font-medium text-ink capitalize">
                <FiTrendingUp className="text-coral-500" /> {tour.difficulty}
              </div>
              <span className="badge bg-ocean-50 text-ocean-800 capitalize">{tour.category}</span>
            </div>

            <div className="flex gap-2 mb-6 overflow-x-auto scrollbar-hide">
              {tabs.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setActiveTab(t.id)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-colors ${
                    activeTab === t.id
                      ? "bg-coral-500 text-white shadow-sm"
                      : "bg-ink/5 text-ink/70 hover:bg-ink/10"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {activeTab === "overview" && (
              <div>
                <h2 className="font-display font-semibold text-xl text-ink mb-3">
                  About this tour
                </h2>
                <p className="text-ink/75 leading-relaxed whitespace-pre-line">
                  {tour.description}
                </p>
              </div>
            )}

            {activeTab === "itinerary" && (
              <div className="space-y-6">
                {tour.itinerary?.length === 0 && (
                  <p className="text-ink/55">Itinerary details coming soon.</p>
                )}
                {tour.itinerary?.map((day) => (
                  <div key={day.day} className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-coral-500 text-white flex items-center justify-center font-bold text-sm shrink-0">
                      {day.day}
                    </div>
                    <div className="pb-6 border-b border-ink/10 flex-1">
                      <h3 className="font-semibold text-ink mb-1">{day.title}</h3>
                      <p className="text-sm text-ink/65">{day.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "inclusions" && (
              <div className="grid sm:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-semibold text-ink mb-3 flex items-center gap-2">
                    <FiCheck className="text-ocean-600" /> Included
                  </h3>
                  <ul className="space-y-2.5">
                    {tour.inclusions?.map((item) => (
                      <li key={item} className="text-sm text-ink/75 flex items-start gap-2">
                        <FiCheck className="text-ocean-600 mt-0.5 shrink-0" size={14} /> {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-ink mb-3 flex items-center gap-2">
                    <FiX className="text-coral-500" /> Not included
                  </h3>
                  <ul className="space-y-2.5">
                    {tour.exclusions?.map((item) => (
                      <li key={item} className="text-sm text-ink/75 flex items-start gap-2">
                        <FiX className="text-coral-500 mt-0.5 shrink-0" size={14} /> {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {activeTab === "reviews" && (
              <div className="space-y-5">
                {isAuthenticated ? (
                  <form
                    onSubmit={handleReviewSubmit}
                    className="p-5 rounded-2xl bg-sand-50 border border-ink/10"
                  >
                    <h3 className="font-semibold text-ink mb-3">Leave a review</h3>
                    <div className="flex items-center gap-1 mb-4">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setReviewRating(star)}
                          onMouseEnter={() => setHoverRating(star)}
                          onMouseLeave={() => setHoverRating(0)}
                        >
                          <FiStar
                            size={24}
                            className={
                              star <= (hoverRating || reviewRating)
                                ? "fill-coral-500 text-coral-500"
                                : "fill-ink/10 text-ink/20"
                            }
                          />
                        </button>
                      ))}
                    </div>
                    <textarea
                      value={reviewComment}
                      onChange={(e) => setReviewComment(e.target.value)}
                      required
                      rows={3}
                      maxLength={500}
                      placeholder="Share your experience on this tour..."
                      className="input-field resize-none mb-4"
                    />
                    <button type="submit" disabled={submittingReview} className="btn-primary">
                      {submittingReview ? "Submitting..." : "Submit Review"}
                    </button>
                    <p className="text-xs text-ink/50 mt-2">
                      You can only review tours you&apos;ve booked and completed.
                    </p>
                  </form>
                ) : (
                  <div className="p-5 rounded-2xl bg-sand-50 border border-ink/10 text-sm text-ink/70">
                    <Link to="/login" className="text-coral-600 font-semibold">
                      Log in
                    </Link>{" "}
                    to leave a review.
                  </div>
                )}

                {reviews.length === 0 ? (
                  <EmptyState
                    title="No reviews yet"
                    message="Be the first to review this tour after booking."
                  />
                ) : (
                  reviews.map((r) => (
                    <div key={r._id} className="p-5 rounded-2xl bg-sand-50 border border-ink/10">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-ocean-gradient text-white flex items-center justify-center text-xs font-bold">
                            {r.user?.name?.charAt(0).toUpperCase()}
                          </div>
                          <p className="font-semibold text-sm text-ink">{r.user?.name}</p>
                        </div>
                        <RatingStars rating={r.rating} showValue={false} />
                      </div>
                      <p className="text-sm text-ink/75">{r.comment}</p>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Sticky Booking Card */}
        <div>
          <div className="card bg-white/95 backdrop-blur-md p-6 sticky top-24 shadow-xl border border-ink/10">
            <div className="flex items-baseline justify-between mb-1">
              <div>
                {(tour.discountPrice > 0 || (offer && festivePrice < basePrice)) && (
                  <p className="text-sm text-ink/40 line-through">
                    ₹{Number(tour.price).toLocaleString("en-IN")}
                  </p>
                )}
                <p className="font-display font-bold text-3xl text-ocean-700">
                  ₹{festivePrice.toLocaleString("en-IN")}
                </p>
              </div>
              <span className="text-xs text-ink/50">per person</span>
            </div>

            {offer && (
              <div className="mt-4 p-3.5 rounded-xl bg-sand-50 border border-ink/10 text-xs space-y-1.5">
                <p className="font-bold text-ink flex items-center gap-1.5">
                  <FiUsers className="text-coral-500" /> {offer.label} ({offer.code})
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

            <div className="mt-4 mb-5">
              <p className="text-xs font-semibold text-ink/60 mb-2 flex items-center gap-1">
                <FiCalendar /> Upcoming dates
              </p>
              <div className="flex flex-wrap gap-2">
                {upcomingDates.map((d) => (
                  <span key={d.toISOString()} className="badge bg-sand-100 text-ink/80">
                    {d.toLocaleDateString("en-IN", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                ))}
              </div>
            </div>

            <Link to={`/booking/${tour.slug}`} className="btn-primary w-full mt-2">
              Book This Tour
            </Link>
            <button onClick={handleFavorite} className="btn-outline w-full mt-3">
              <FiHeart /> Save to Favorites
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TourDetails;
