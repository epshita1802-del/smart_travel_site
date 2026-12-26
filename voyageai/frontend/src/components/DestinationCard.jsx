import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowUpRight, FiStar } from "react-icons/fi";
import RatingStars from "./RatingStars";
import { getTravelImage, DEFAULT_TRAVEL_IMAGE } from "../utils/getTravelImage";
import { useSeasonalTheme } from "../context/SeasonalThemeContext";

const DestinationCard = ({ destination }) => {
  const imgSrc = getTravelImage(destination.coverImage, destination.name);
  const { getDestinationOffer } = useSeasonalTheme();
  const offer = getDestinationOffer(destination._id);

  const basePrice = Number(destination.averageBudget || 0);
  let discountedPrice = basePrice;
  let discountBadgeText = "";

  if (offer && basePrice > 0) {
    if (offer.discountType === "fixed") {
      discountedPrice = Math.max(0, basePrice - offer.discountValue);
      discountBadgeText = `₹${offer.discountValue} OFF`;
    } else {
      discountedPrice = Math.round(basePrice * (1 - offer.discountValue / 100));
      discountBadgeText = `${offer.discountValue}% OFF`;
    }
  }

  return (
    <motion.div whileHover={{ y: -6 }} transition={{ duration: 0.25 }}>
      <Link to={`/destinations/${destination.slug}`} className="card group block relative">
        <div className="relative aspect-[3/4] overflow-hidden">
          <img
            src={imgSrc}
            alt={destination.name}
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = DEFAULT_TRAVEL_IMAGE;
            }}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-transparent" />

          {/* Seasonal / Admin Special Offer Sticker Badge */}
          {offer && (
            <div className="absolute top-3.5 left-3.5 right-14 flex flex-wrap gap-1.5 z-10">
              <span
                style={{ backgroundColor: "var(--theme-primary)" }}
                className="inline-flex items-center gap-1 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-md"
              >
                <FiStar size={10} /> {offer.label} • {discountBadgeText}
              </span>
            </div>
          )}

          <div className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-white/15 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <FiArrowUpRight className="text-white" />
          </div>

          <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
            <p className="text-xs uppercase tracking-wider text-white/75 font-semibold mb-1">
              {destination.country || "India"}
            </p>
            <h3 className="font-display font-bold text-xl mb-2">{destination.name}</h3>
            <div className="flex items-center justify-between gap-2">
              <RatingStars rating={destination.rating} showValue reviews={null} size={12} />
              {basePrice > 0 && (
                <div className="text-right">
                  {offer && discountedPrice < basePrice ? (
                    <div className="bg-white/15 backdrop-blur-md rounded-full px-3 py-1 flex items-center gap-1.5">
                      <span className="text-[11px] line-through text-white/60">
                        ₹{basePrice.toLocaleString("en-IN")}
                      </span>
                      <span className="text-xs font-bold text-amber-300">
                        ₹{discountedPrice.toLocaleString("en-IN")}
                      </span>
                    </div>
                  ) : (
                    <span className="text-xs font-semibold bg-white/15 backdrop-blur-md rounded-full px-3 py-1">
                      from ₹{basePrice.toLocaleString("en-IN")}
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default DestinationCard;
