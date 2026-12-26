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
import useDocumentTitle from "../hooks/useDocumentTitle";
import * as destinationService from "../services/destinationService";
import * as tourService from "../services/tourService";

const HOST = "https://" + "images." + "unsplash.com";

const HERO_SHOWCASE = [
  {
    id: "manali",
    name: "Manali & Solang",
    state: "Himachal Pradesh",
    match: "98% AI Match",
    price: "₹11,200 • 4 Days",
    tag: "Snow & Adventure",
    image: HOST + "/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=900&q=80",
    backdrop: HOST + "/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: "kerala",
    name: "Munnar & Alleppey",
    state: "Kerala",
    match: "96% AI Match",
    price: "₹15,200 • 4 Days",
    tag: "Backwaters & Tea Hills",
    image: HOST + "/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=900&q=80",
    backdrop: HOST + "/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: "jaipur",
    name: "Jaipur Royal Forts",
    state: "Rajasthan",
    match: "95% AI Match",
    price: "₹9,600 • 3 Days",
    tag: "Heritage & Culture",
    image: HOST + "/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=900&q=80",
    backdrop: HOST + "/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: "ladakh",
    name: "Leh & Pangong Tso",
    state: "Ladakh",
    match: "97% AI Match",
    price: "₹22,500 • 5 Days",
    tag: "Himalayan Expedition",
    image: HOST + "/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=900&q=80",
    backdrop: HOST + "/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=1600&q=80",
  },
];

// Preload hero images once into browser cache for smooth 0ms transitions
if (typeof window !== "undefined") {
  HERO_SHOWCASE.forEach((item) => {
    const img = new Image();
    img.src = item.image;
  });
}

const QUICK_SEARCH_CHIPS = ["Manali", "Jaipur", "Goa", "Leh Ladakh", "Munnar"];

const stats = [
  { value: "20+", label: "Indian Destinations" },
  { value: "75+", label: "Curated Packages" },
  { value: "4.9★", label: "Average Rating" },
  { value: "24/7", label: "Instant AI Planner" },
];

const features = [
  {
    icon: FiCompass,
    title: "Curated Indian tours",
    text: "Hand-picked packages across Himalayan valleys, royal Rajasthan forts, coastal Goa, and Kerala backwaters.",
  },
  {
    icon: FiCpu,
    title: "Zero-latency AI planner",
    text: "Get weighted destination matches, INR budgets, day-wise itineraries, and weather-smart packing lists instantly.",
  },
  {
    icon: FiShield,
    title: "Transparent booking",
    text: "Clear per-person pricing in INR, flexible cancellations, and a personal dashboard for every journey.",
  },
];

const Home = () => {
  useDocumentTitle("Home");
  const [destinations, setDestinations] = useState([]);
  const [tours, setTours] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const load = async () => {
      try {
        const [destRes, tourRes] = await Promise.all([
          destinationService.getDestinations({ featured: true, limit: 4 }),
          tourService.getTours({ featured: true, limit: 6 }),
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

  const currentCard = HERO_SHOWCASE[activeSlide];

  return (
    <div>
      {/* Cinematic Ken Burns Motion Hero */}
      <section className="relative overflow-hidden bg-ocean-gradient min-h-[82vh] flex items-center">
        {/* Continuous Slow-Zoom & Pan Scenic Backdrop */}
        <div className="absolute inset-0 overflow-hidden">
          <AnimatePresence mode="sync">
            <motion.img
              key={currentCard.id + "-bg"}
              src={currentCard.backdrop}
              alt=""
              initial={{ opacity: 0, scale: 1.02 }}
              animate={{ opacity: 0.34, scale: 1.12 }}
              exit={{ opacity: 0 }}
              transition={{
                opacity: { duration: 1.4, ease: "easeInOut" },
                scale: { duration: 7, ease: "linear" },
              }}
              className="absolute inset-0 w-full h-full object-cover"
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/60 to-ink/40" />
        </div>

        {/* Animated Ambient Light Orbs */}
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.25, 0.4, 0.25] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-28 -right-28 w-96 h-96 rounded-full bg-coral-500/35 blur-3xl pointer-events-none"
        />
        <motion.div
          animate={{ scale: [1.1, 1, 1.1], opacity: [0.2, 0.35, 0.2] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-28 -left-20 w-80 h-80 rounded-full bg-ocean-300/25 blur-3xl pointer-events-none"
        />

        <div className="container-app relative z-10 py-14 lg:py-16 grid lg:grid-cols-[1.1fr_0.9fr] gap-10 items-center">
          {/* Left Column: Headline + Search + Quick Chips + Stats */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-coral-300 text-xs font-semibold uppercase tracking-wider mb-4">
              <FiCpu /> AI-Powered Indian Travel Planner
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-white leading-[1.06] text-balance mb-5">
              Journeys planned by you, <span className="text-coral-300">perfected</span> by AI
            </h1>

            <p className="text-white/75 text-base sm:text-lg mb-6 max-w-lg leading-relaxed">
              Discover handpicked Indian destinations, book curated tours in INR, and let VoyageAI
              craft your day-wise itinerary and packing list in seconds.
            </p>

            <HeroSearchBar />

            {/* Quick-Search Destination Pills */}
            <div className="flex flex-wrap items-center gap-2 mt-4">
              <span className="text-xs text-white/50 font-medium">Trending:</span>
              {QUICK_SEARCH_CHIPS.map((place) => (
                <Link
                  key={place}
                  to={`/packages?search=${encodeURIComponent(place)}`}
                  className="text-xs font-medium px-3 py-1 rounded-full bg-white/10 hover:bg-coral-500 text-white/85 hover:text-white backdrop-blur-sm border border-white/10 transition-colors"
                >
                  {place}
                </Link>
              ))}
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-4 gap-4 sm:gap-8 mt-8 pt-6 border-t border-white/10 max-w-lg">
              {stats.map((s) => (
                <div key={s.label}>
                  <p className="font-display font-bold text-xl sm:text-2xl text-white">{s.value}</p>
                  <p className="text-[11px] sm:text-xs text-white/55">{s.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Interactive Floating Destination Deck */}
          <div className="hidden lg:block relative">
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative max-w-md mx-auto"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white/15 aspect-[4/4.6] bg-ink">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentCard.id}
                    src={currentCard.image}
                    alt={currentCard.name}
                    initial={{ opacity: 0.3, scale: 1.08 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.3 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/15 to-transparent" />

                {/* Top-Right Live Tag */}
                <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-black/45 backdrop-blur-md text-white text-xs font-semibold flex items-center gap-1.5 border border-white/15">
                  <FiPlay size={11} className="text-coral-400" /> {currentCard.tag}
                </div>

                {/* Bottom Card Info */}
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <p className="text-xs uppercase tracking-wider text-coral-300 font-semibold">
                    {currentCard.state}, India
                  </p>
                  <div className="flex items-end justify-between gap-2 mt-1">
                    <h3 className="font-display font-bold text-2xl">{currentCard.name}</h3>
                    <span className="text-xs font-bold bg-white/15 backdrop-blur-md px-3 py-1 rounded-full">
                      {currentCard.price}
                    </span>
                  </div>
                </div>
              </div>

              {/* Floating AI Match Card */}
              <motion.div
                key={currentCard.id + "-badge"}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45 }}
                className="absolute -left-8 top-8 bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-xl border border-ink/5 w-52"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-coral-600">
                    AI Recommended
                  </span>
                  <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                    {currentCard.match}
                  </span>
                </div>
                <p className="font-display font-bold text-sm text-ink">{currentCard.name}</p>
                <p className="text-[11px] text-ink/50 mt-0.5">Personalized itinerary ready</p>
              </motion.div>

              {/* Interactive Slide Selector Pills */}
              <div className="flex items-center justify-center gap-2 mt-4">
                {HERO_SHOWCASE.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${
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
      </section>

      {/* Features */}
      <section className="container-app py-16">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="section-eyebrow justify-center">Why VoyageAI</span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold mt-2 text-balance">
            Everything you need for your next Indian journey
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="card p-7 hover:-translate-y-1 transition-transform duration-200"
            >
              <div className="w-12 h-12 rounded-xl bg-coral-50 text-coral-600 flex items-center justify-center mb-4">
                <f.icon size={22} />
              </div>
              <h3 className="font-display font-semibold text-xl mb-2">{f.title}</h3>
              <p className="text-ink/55 text-sm leading-relaxed">{f.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured destinations */}
      <section className="bg-sand-100/60 py-16">
        <div className="container-app">
          <div className="flex items-end justify-between mb-8 flex-wrap gap-4">
            <div>
              <span className="section-eyebrow"><FiMapPin /> Trending now</span>
              <h2 className="text-3xl sm:text-4xl font-display font-bold mt-2">Featured destinations</h2>
            </div>
            <Link to="/destinations" className="btn-outline">
              View all <FiArrowRight />
            </Link>
          </div>

          {loading ? (
            <Loader />
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {destinations.map((d) => (
                <DestinationCard key={d._id} destination={d} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Featured tours */}
      <section className="container-app py-16">
        <div className="flex items-end justify-between mb-8 flex-wrap gap-4">
          <div>
            <span className="section-eyebrow">Best sellers</span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold mt-2">Popular tour packages</h2>
          </div>
          <Link to="/packages" className="btn-outline">
            View all <FiArrowRight />
          </Link>
        </div>

        {loading ? (
          <Loader />
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {tours.map((t) => (
              <TourCard key={t._id} tour={t} />
            ))}
          </div>
        )}
      </section>

      {/* AI Planner CTA */}
      <section className="container-app pb-16">
        <div className="relative rounded-xl2 overflow-hidden bg-sunset-gradient p-10 lg:p-14 text-center">
          <div className="absolute inset-0 bg-glass-shine" />
          <div className="relative">
            <FiStar className="mx-auto text-white mb-3" size={34} />
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mb-3 max-w-xl mx-auto text-balance">
              Not sure where to go? Let AI plan it for you.
            </h2>
            <p className="text-white/85 mb-7 max-w-lg mx-auto text-sm sm:text-base">
              Get personalized Indian destination picks, INR budget estimates, and a day-by-day itinerary in seconds.
            </p>
            <Link to="/ai-planner" className="btn bg-white text-coral-600 hover:bg-white/90 hover:-translate-y-0.5">
              Try AI Planner <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
