import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiCompass, FiCpu, FiShield, FiArrowRight, FiMapPin, FiStar, FiPlay,
} from "react-icons/fi";
import HeroSearchBar from "../components/HeroSearchBar";
import DestinationCard from "../components/DestinationCard";
import TourCard from "../components/TourCard";
import Loader from "../components/Loader";
import AmbientTravelDecor from "../components/AmbientTravelDecor";
import useDocumentTitle from "../hooks/useDocumentTitle";
import * as destinationService from "../services/destinationService";
import * as tourService from "../services/tourService";

const IMG_HOST = "https://" + "images." + "unsplash.com";
const VID_HOST = "https://" + "commondatastorage." + "googleapis.com";

const HERO_VIDEOS = [
  VID_HOST + "/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
  VID_HOST + "/gtv-videos-bucket/sample/ForBiggerFun.mp4",
];

const HERO_SHOWCASE = [
  {
    id: "gulmarg",
    name: "Gulmarg Gondola & Peaks",
    state: "Kashmir",
    match: "99% AI Match",
    price: "₹16,500 • 5 Days",
    tag: "Alpine Snow & Ski",
    image: IMG_HOST + "/photo-1597074866923-dc0589150358?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "andaman",
    name: "Havelock Radhanagar Cove",
    state: "Andaman Islands",
    match: "97% AI Match",
    price: "₹19,800 • 5 Days",
    tag: "Turquoise Coral Reefs",
    image: IMG_HOST + "/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "hampi",
    name: "Hampi Boulder Temples",
    state: "Karnataka",
    match: "96% AI Match",
    price: "₹8,900 • 3 Days",
    tag: "UNESCO Stone Heritage",
    image: IMG_HOST + "/photo-1600100397608-f010f423b971?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "darjeeling",
    name: "Darjeeling Toy Train & Tea",
    state: "West Bengal",
    match: "95% AI Match",
    price: "₹11,400 • 4 Days",
    tag: "Kanchenjunga Sunrise",
    image: IMG_HOST + "/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=900&q=80",
  },
];

const HERO_FALLBACK_POSTER =
  IMG_HOST + "/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1600&q=80";

const POLAROID_MOUNTAIN_IMG =
  IMG_HOST + "/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=400&q=80";

if (typeof window !== "undefined") {
  HERO_SHOWCASE.forEach((item) => {
    const img = new Image();
    img.src = item.image;
  });
}

const QUICK_SEARCH_CHIPS = ["Manali", "Jaipur", "Goa", "Leh Ladakh", "Munnar"];

const MARQUEE_ROUTES = [
  "Kashmir Alpine Meadows",
  "Andaman Coral Lagoons",
  "Hampi UNESCO Monoliths",
  "Darjeeling Himalayan Rail",
  "Kerala Emerald Backwaters",
  "Rishikesh Ganga Rapids",
  "Udaipur Lake Palaces",
  "Kaziranga Rhino Safari",
];

const stats = [
  { value: "20+", label: "Indian Destinations" },
  { value: "75+", label: "Curated Packages" },
  { value: "4.9★", label: "Average Rating" },
  { value: "24/7", label: "Instant AI Planner" },
];

const features = [
  {
    icon: FiCompass,
    badge: "Vetted Routes",
    title: "Curated Indian tours",
    text: "Hand-picked packages across Himalayan valleys, royal Rajasthan forts, coastal Goa, and Kerala backwaters.",
  },
  {
    icon: FiCpu,
    badge: "Instant Engine",
    title: "Zero-latency AI planner",
    text: "Get weighted destination matches, INR budgets, day-wise itineraries, and weather-smart packing lists instantly.",
  },
  {
    icon: FiShield,
    badge: "100% Clear INR",
    title: "Transparent booking",
    text: "Clear per-person pricing in INR, flexible cancellations, and a personal dashboard for every journey.",
  },
];

const AI_CTA_PILLS = [
  "✨ 98% Manali Snow Match",
  "🗓️ 4-Day Jaipur Heritage Plan",
  "🎒 Ladakh Altitude Checklist",
  "💰 Instant INR Budget Split",
];

const GlowFeatureCard = ({ feature, index }) => {
  const [mousePos, setMousePos] = useState({ x: 150, y: 100 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -6 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35, delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="card p-7 relative overflow-hidden group border border-ink/5 hover:border-coral-500/40 transition-all duration-300"
    >
      {/* Interactive Cursor-Following Warm Glow Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity: hovered ? 1 : 0,
          background: `radial-gradient(280px circle at ${mousePos.x}px ${mousePos.y}px, rgba(250, 74, 23, 0.12), rgba(15, 76, 92, 0.05) 50%, transparent 80%)`,
        }}
      />

      {/* Animated Top Gradient Accent Line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-sunset-gradient scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div className="w-12 h-12 rounded-2xl bg-coral-50 text-coral-600 group-hover:bg-coral-500 group-hover:text-white group-hover:shadow-glow flex items-center justify-center transition-all duration-300">
            <feature.icon size={22} />
          </div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-ink/45 bg-sand-100 group-hover:bg-coral-50 group-hover:text-coral-700 px-2.5 py-1 rounded-full transition-colors">
            {feature.badge}
          </span>
        </div>
        <h3 className="font-display font-semibold text-xl mb-2 text-ink group-hover:text-coral-600 transition-colors">
          {feature.title}
        </h3>
        <p className="text-ink/55 text-sm leading-relaxed">{feature.text}</p>
      </div>
    </motion.div>
  );
};

const Home = () => {
  useDocumentTitle("Home");
  const [destinations, setDestinations] = useState([]);
  const [tours, setTours] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeSlide, setActiveSlide] = useState(0);
  const [tourBatch, setTourBatch] = useState(0);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const [destRes, tourRes] = await Promise.all([
          destinationService.getDestinations({ limit: 8 }),
          tourService.getTours({ limit: 9 }),
        ]);
        setDestinations(destRes.data || []);
        setTours(tourRes.data || []);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SHOWCASE.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  const totalBatches = Math.max(1, Math.ceil(tours.length / 3));
  useEffect(() => {
    if (totalBatches <= 1) return;
    const timer = setInterval(() => {
      setTourBatch((prev) => (prev + 1) % totalBatches);
    }, 6000);
    return () => clearInterval(timer);
  }, [totalBatches]);

  const visibleTours = tours.slice(tourBatch * 3, tourBatch * 3 + 3);
  const currentCard = HERO_SHOWCASE[activeSlide];

  return (
    <div className="relative overflow-x-hidden">
      <AmbientTravelDecor />

      {/* Compact Framed Hero Banner */}
      <section className="container-app pt-4 pb-6 relative z-10">
        <div className="relative overflow-hidden bg-ocean-gradient rounded-3xl min-h-[66vh] flex items-center shadow-xl border border-ink/10">
          <div className="absolute inset-0 overflow-hidden">
            {!videoFailed ? (
              <video
                autoPlay
                muted
                loop
                playsInline
                poster={HERO_FALLBACK_POSTER}
                onError={() => setVideoFailed(true)}
                className="w-full h-full object-cover opacity-35 scale-105"
              >
                <source src={HERO_VIDEOS[0]} type="video/mp4" />
                <source src={HERO_VIDEOS[1]} type="video/mp4" />
              </video>
            ) : (
              <motion.img
                src={HERO_FALLBACK_POSTER}
                alt=""
                animate={{ scale: [1.02, 1.12, 1.02] }}
                transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
                className="w-full h-full object-cover opacity-35"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/60 to-ink/40" />
          </div>

          <motion.div
            animate={{ scale: [1, 1.15, 1], opacity: [0.25, 0.4, 0.25] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-coral-500/35 blur-3xl pointer-events-none"
          />
          <motion.div
            animate={{ scale: [1.1, 1, 1.1], opacity: [0.2, 0.35, 0.2] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-24 -left-20 w-72 h-72 rounded-full bg-ocean-300/25 blur-3xl pointer-events-none"
          />

          <div className="w-full px-6 sm:px-10 lg:px-12 py-10 lg:py-12 relative z-10 grid lg:grid-cols-[1.15fr_0.85fr] gap-8 items-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-coral-300 text-[11px] font-semibold uppercase tracking-wider mb-3">
                <FiCpu /> AI-Powered Indian Travel Planner
              </div>

              <h1 className="text-3xl sm:text-5xl font-display font-bold text-white leading-[1.08] text-balance mb-4">
                Journeys planned by you, <span className="text-coral-300">perfected</span> by AI
              </h1>

              <p className="text-white/75 text-sm sm:text-base mb-5 max-w-lg leading-relaxed">
                Discover handpicked Indian destinations, book curated tours in INR, and let VoyageAI
                craft your day-wise itinerary and packing list in seconds.
              </p>

              <HeroSearchBar />

              <div className="flex flex-wrap items-center gap-2 mt-3.5">
                <span className="text-xs text-white/50 font-medium">Trending:</span>
                {QUICK_SEARCH_CHIPS.map((place) => (
                  <Link
                    key={place}
                    to={`/packages?search=${encodeURIComponent(place)}`}
                    className="text-xs font-medium px-2.5 py-1 rounded-full bg-white/10 hover:bg-coral-500 text-white/85 hover:text-white backdrop-blur-sm border border-white/10 transition-colors"
                  >
                    {place}
                  </Link>
                ))}
              </div>

              <div className="grid grid-cols-4 gap-4 sm:gap-6 mt-6 pt-5 border-t border-white/10 max-w-lg">
                {stats.map((s) => (
                  <div key={s.label}>
                    <p className="font-display font-bold text-lg sm:text-2xl text-white">{s.value}</p>
                    <p className="text-[11px] text-white/55">{s.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right Column: Compact Interactive Floating Destination Deck */}
            <div className="hidden lg:block relative">
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="relative max-w-sm mx-auto"
              >
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border-2 border-white/15 aspect-[4/4.1] bg-ink">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={currentCard.id}
                      src={currentCard.image}
                      alt={currentCard.name}
                      initial={{ opacity: 0.3, scale: 1.07 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0.3 }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                      className="w-full h-full object-cover"
                    />
                  </AnimatePresence>
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/15 to-transparent" />

                  <div className="absolute top-3.5 right-3.5 px-2.5 py-1 rounded-full bg-black/45 backdrop-blur-md text-white text-[11px] font-semibold flex items-center gap-1.5 border border-white/15">
                    <FiPlay size={10} className="text-coral-400" /> {currentCard.tag}
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <p className="text-[11px] uppercase tracking-wider text-coral-300 font-semibold">
                      {currentCard.state}, India
                    </p>
                    <div className="flex items-end justify-between gap-2 mt-0.5">
                      <h3 className="font-display font-bold text-xl">{currentCard.name}</h3>
                      <span className="text-[11px] font-bold bg-white/15 backdrop-blur-md px-2.5 py-1 rounded-full shrink-0">
                        {currentCard.price}
                      </span>
                    </div>
                  </div>
                </div>

                <motion.div
                  key={currentCard.id + "-badge"}
                  initial={{ opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.45 }}
                  className="absolute -left-6 top-6 bg-white/95 backdrop-blur-md rounded-2xl p-3.5 shadow-xl border border-ink/5 w-48"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[9px] font-bold uppercase tracking-wider text-coral-600">
                      AI Pick
                    </span>
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                      {currentCard.match}
                    </span>
                  </div>
                  <p className="font-display font-bold text-xs text-ink truncate">{currentCard.name}</p>
                  <p className="text-[10px] text-ink/50 mt-0.5">Itinerary ready</p>
                </motion.div>

                <div className="flex items-center justify-center gap-1.5 mt-3">
                  {HERO_SHOWCASE.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveSlide(idx)}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all ${
                        activeSlide === idx
                          ? "bg-coral-500 text-white shadow-glow"
                          : "bg-white/15 text-white/75 hover:bg-white/25 backdrop-blur-sm"
                      }`}
                    >
                      {item.name.split(" ")[0]}
                    </button>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Smooth Continuous Indian Circuits Ticker Strip */}
      <div className="bg-ink text-white/85 py-3 overflow-hidden border-y border-white/10 relative z-10">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
          className="flex items-center gap-8 whitespace-nowrap w-max"
        >
          {[...MARQUEE_ROUTES, ...MARQUEE_ROUTES].map((route, idx) => (
            <span key={idx} className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide">
              <span className="w-1.5 h-1.5 rounded-full bg-coral-400" />
              {route}
            </span>
          ))}
        </motion.div>
      </div>

      {/* Why VoyageAI: Fixed 3-Column Grid with Cursor Glow & Hover Light Effect */}
      <section className="container-app py-14 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="section-eyebrow justify-center">Why VoyageAI</span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold mt-2 text-balance">
            Everything you need for your next Indian journey
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <GlowFeatureCard key={f.title} feature={f} index={i} />
          ))}
        </div>
      </section>

      {/* Featured Destinations: Continuous Left-to-Right Moving Carousel Loop */}
      <section className="bg-sand-100/75 backdrop-blur-[2px] py-14 relative z-10 overflow-hidden">
        <div className="container-app flex items-end justify-between mb-8 flex-wrap gap-4">
          <div>
            <span className="section-eyebrow"><FiMapPin /> Trending now</span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold mt-2">Featured destinations</h2>
          </div>
          <Link to="/destinations" className="btn-outline">
            View all <FiArrowRight />
          </Link>
        </div>

        {loading ? (
          <div className="container-app">
            <Loader />
          </div>
        ) : (
          <div className="relative w-full overflow-hidden py-2">
            <motion.div
              animate={{ x: ["-50%", "0%"] }}
              transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
              className="flex gap-6 w-max px-3"
            >
              {[...destinations, ...destinations].map((d, idx) => (
                <div key={`${d._id}-${idx}`} className="w-[260px] sm:w-[290px] shrink-0">
                  <DestinationCard destination={d} />
                </div>
              ))}
            </motion.div>
          </div>
        )}
      </section>

      {/* Auto-Fading Popular Tour Packages (3 Cards Swapping Every 6 Seconds) */}
      <section className="container-app py-14 relative z-10">
        <div className="flex items-end justify-between mb-8 flex-wrap gap-4">
          <div>
            <span className="section-eyebrow">Best sellers • Auto-updating</span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold mt-2">Popular tour packages</h2>
          </div>
          <div className="flex items-center gap-3">
            {totalBatches > 1 && (
              <div className="flex items-center gap-1.5">
                {Array.from({ length: totalBatches }).map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setTourBatch(idx)}
                    aria-label={`Show package set ${idx + 1}`}
                    className={`h-2.5 rounded-full transition-all ${
                      tourBatch === idx ? "w-7 bg-coral-500" : "w-2.5 bg-ink/20 hover:bg-ink/40"
                    }`}
                  />
                ))}
              </div>
            )}
            <Link to="/packages" className="btn-outline">
              View all <FiArrowRight />
            </Link>
          </div>
        </div>

        {loading ? (
          <Loader />
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={tourBatch}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.65, ease: "easeInOut" }}
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {visibleTours.map((t) => (
                <TourCard key={t._id} tour={t} />
              ))}
            </motion.div>
          </AnimatePresence>
        )}
      </section>

      {/* Compact Scenic Scrapbook AI Planner CTA (Matching Your Mockup) */}
      <section className="container-app pb-14 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="relative rounded-3xl overflow-hidden bg-ocean-gradient px-6 py-8 sm:px-10 sm:py-9 text-center shadow-xl border border-white/15"
        >
          {/* Misty Lake, Mountains & Palace Scenic Layer */}
          <img
            src="/bg2.png"
            alt=""
            className="absolute inset-0 w-full h-full object-cover object-center opacity-45 pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B2D36]/85 via-[#0F4C5C]/70 to-[#143D47]/80 pointer-events-none" />

          {/* Left Floating Tilted Mountain Polaroid & Dotted Plane Trail */}
          <motion.div
            animate={{ y: [0, -5, 0], rotate: [-7, -5, -7] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="hidden md:block absolute left-6 top-5 w-28 p-1.5 bg-white rounded-xl shadow-xl pointer-events-none"
          >
            <img
              src={POLAROID_MOUNTAIN_IMG}
              alt=""
              className="w-full h-20 object-cover rounded-lg"
            />
            <p className="text-[9px] font-bold text-ink/60 text-center mt-1">Manali • Ladakh</p>
          </motion.div>

          {/* Top-Left Dotted Flight Path & Paper Airplane */}
          <svg
            viewBox="0 0 180 70"
            className="hidden lg:block absolute left-32 top-3 w-36 h-14 text-white/60 pointer-events-none"
            fill="none"
          >
            <path d="M6 52 C45 64, 95 45, 136 22" stroke="currentColor" strokeWidth="1.75" strokeDasharray="4 5" />
            <path d="M140 20 L166 14 L151 28 L155 38 L145 30 L135 34 Z" fill="#FFFFFF" />
          </svg>

          {/* Right Floating Hot Air Balloon & Compass Ring */}
          <motion.div
            animate={{ y: [0, -7, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
            className="hidden md:flex flex-col items-center absolute right-10 top-5 pointer-events-none opacity-85"
          >
            <div className="w-11 h-13 rounded-t-full rounded-b-xl bg-gradient-to-b from-amber-300 via-coral-400 to-rose-500 shadow-lg border border-white/40" />
            <div className="w-4 h-2.5 bg-amber-900 rounded-sm mt-1" />
          </motion.div>

          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="hidden lg:block absolute -right-12 -bottom-12 w-44 h-44 rounded-full border-2 border-dashed border-white/25 pointer-events-none"
          />

          {/* Center Compact Content */}
          <div className="relative z-10 max-w-xl mx-auto">
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
              className="w-11 h-11 rounded-xl bg-coral-500 flex items-center justify-center mx-auto mb-3 shadow-glow border border-white/25"
            >
              <FiStar className="text-white" size={22} />
            </motion.div>

            <h2 className="text-2xl sm:text-3xl font-display font-bold text-white mb-2 text-balance">
              Not sure where to <span className="text-amber-300">go?</span> Let{" "}
              <span className="text-coral-300">AI</span> plan it for you.
            </h2>
            <p className="text-white/85 mb-4 text-xs sm:text-sm max-w-md mx-auto">
              Get personalized Indian destination picks, INR budget estimates, and a day-by-day itinerary in seconds.
            </p>

            {/* Compact Floating AI Feature Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2 mb-5">
              {AI_CTA_PILLS.map((pill, idx) => (
                <motion.span
                  key={pill}
                  animate={{ y: [0, idx % 2 === 0 ? -3 : 3, 0] }}
                  transition={{ duration: 3.5 + idx * 0.4, repeat: Infinity, ease: "easeInOut" }}
                  className="text-[11px] font-semibold text-white/95 bg-white/15 backdrop-blur-md border border-white/20 px-3 py-1 rounded-full"
                >
                  {pill}
                </motion.span>
              ))}
            </div>

            <Link
              to="/ai-planner"
              className="btn bg-coral-500 text-white hover:bg-coral-600 hover:-translate-y-0.5 shadow-glow border-0 px-6 py-2.5 text-sm"
            >
              Try AI Planner <FiArrowRight />
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default Home;
