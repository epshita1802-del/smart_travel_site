import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiStar, FiHeart, FiArrowRight } from "react-icons/fi";
import Loader from "../../components/Loader";
import EmptyState from "../../components/EmptyState";
import TourCard from "../../components/TourCard";
import AmbientTravelDecor from "../../components/AmbientTravelDecor";
import * as userService from "../../services/userService";

const Favorites = () => {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const data = await userService.getFavorites();
      setFavorites(data || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleFavoriteChange = (tourId) => {
    setFavorites((prev) => prev.filter((t) => t._id !== tourId));
  };

  if (loading) return <Loader full />;

  return (
    <div className="space-y-6 relative">
      <AmbientTravelDecor />

      {/* Header Card with Wishlist Count & AI Planner CTA */}
      <div className="card p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
            <FiHeart size={20} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-display font-bold text-ink">Favorite Tours</h1>
              <span className="badge bg-rose-50 text-rose-700 text-xs font-bold">
                {favorites.length} Saved
              </span>
            </div>
            <p className="text-xs text-ink/50 mt-0.5">
              Your shortlisted Indian packages — book anytime or build a custom AI day-wise plan.
            </p>
          </div>
        </div>

        <Link to="/ai-planner" className="btn-primary !py-2.5 !px-4 text-xs shrink-0">
          <FiStar size={14} /> Plan Saved Tours with AI
        </Link>
      </div>

      {/* Saved Tours Grid */}
      <div className="relative z-10">
        {favorites.length === 0 ? (
          <EmptyState
            title="Your wishlist is empty"
            message="Tap the heart icon on any Indian tour package to save it here for quick booking."
            action={
              <Link to="/packages" className="btn-primary">
                Explore Tour Packages <FiArrowRight />
              </Link>
            }
          />
        ) : (
          <div className="grid sm:grid-cols-2 gap-6">
            {favorites.map((t) => (
              <TourCard key={t._id} tour={t} favorited onFavoriteChange={handleFavoriteChange} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Favorites;
