import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiCompass, FiCpu, FiHeart, FiMapPin, FiArrowRight, FiStar } from "react-icons/fi";
import useDocumentTitle from "../hooks/useDocumentTitle";
import AmbientTravelDecor from "../components/AmbientTravelDecor";

const values = [
  {
    icon: FiCompass,
    title: "Curated Indian journeys",
    text: "Every tour across Himachal, Rajasthan, Kerala, Goa, and the North-East is vetted for safety and authenticity.",
  },
  {
    icon: FiCpu,
    title: "Smart AI planning",
    text: "We pair local travel insights with weighted AI scoring to craft day-wise itineraries and packing lists in seconds.",
  },
  {
    icon: FiHeart,
    title: "Traveler-centric",
    text: "Flexible bookings, transparent INR pricing, and responsive human support at every step of your trip.",
  },
  {
    icon: FiMapPin,
    title: "Pan-India coverage",
    text: "From high-altitude Ladakh expeditions to serene Alleppey backwaters, explore every corner of India.",
  },
];

const stats = [
  { value: "20+", label: "Indian Destinations" },
  { value: "75+", label: "Curated Tour Packages" },
  { value: "5", label: "Smart AI Planner Tools" },
  { value: "4.9★", label: "Traveler Satisfaction" },
];

const STORY_IMG =
  "https://" + "unsplash.com";

const FALLBACK_STORY_IMG =
  "https://" + "unsplash.com";

const About = () => {
  useDocumentTitle("About Us");

  return (
    <div className="relative">
      <AmbientTravelDecor />

      {/* Clean Light Editorial Hero */}
      <section className="container-app pt-10 pb-8 text-center relative z-10">
        <span className="section-eyebrow justify-center mb-2">About VoyageAI</span>
        <h1 className="text-3xl sm:text-5xl font-display font-bold mb-4 text-ink max-w-3xl mx-auto leading-tight">
          Making Indian travel planning effortless, one journey at a time
        </h1>
        <p className="text-ink/60 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
          VoyageAI blends curated tour packages with smart AI-powered recommendations to help travelers
          discover, plan, and book unforgettable journeys across India — without the guesswork.
        </p>

        {/* Compact Metrics Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto mt-8">
          {stats.map((s) => (
            <div key={s.label} className="card p-4 text-center">
              <p className="font-display font-bold text-2xl text-coral-600">{s.value}</p>
              <p className="text-xs text-ink/55 mt-0.5 font-medium">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Our Story Section */}
      <section className="container-app py-10 relative z-10">
        <div className="card p-6 sm:p-10 grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <motion.img
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            src={STORY_IMG}
            alt="Travel map, camera, and field notes"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = FALLBACK_STORY_IMG;
            }}
            className="rounded-2xl shadow-soft w-full aspect-[4/3] object-cover"
          />
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-coral-600">Our Story</span>
            <h2 className="text-2xl sm:text-3xl font-display font-bold mt-1.5 mb-4 text-ink">
              Built for modern explorers
            </h2>
            <p className="text-ink/65 text-sm sm:text-base leading-relaxed mb-4">
              VoyageAI was built on a simple idea: planning an incredible trip shouldn't take longer than
              the journey itself. We combined handpicked Indian tours with an intelligent planning engine
              that matches your budget, season, and travel style in seconds.
            </p>
            <p className="text-ink/65 text-sm sm:text-base leading-relaxed mb-6">
              Whether you're chasing snow in Manali, exploring royal forts in Jaipur, or unwinding in
              Kerala's backwaters, VoyageAI gives you day-wise itineraries, weather-smart packing lists,
              and transparent INR pricing in one place.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/ai-planner" className="btn-primary !py-2.5 !px-5 text-xs">
                <FiStar size={14} /> Try AI Trip Planner
              </Link>
              <Link to="/packages" className="btn-outline !py-2.5 !px-5 text-xs">
                Browse Packages <FiArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="container-app py-10 relative z-10">
        <div className="text-center max-w-xl mx-auto mb-8">
          <span className="section-eyebrow justify-center">What we stand for</span>
          <h2 className="text-2xl sm:text-3xl font-display font-bold mt-2 text-ink">Our values</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {values.map((v) => (
            <div key={v.title} className="card p-6 hover:-translate-y-1 transition-transform duration-200">
              <div className="w-11 h-11 rounded-xl bg-coral-50 text-coral-600 flex items-center justify-center mb-4">
                <v.icon size={20} />
              </div>
              <h3 className="font-display font-bold text-base mb-2 text-ink">{v.title}</h3>
              <p className="text-xs sm:text-sm text-ink/60 leading-relaxed">{v.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;
