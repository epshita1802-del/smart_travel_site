import { Link } from "react-router-dom";
import {
  FiCompass, FiCpu, FiHeart, FiMapPin, FiArrowRight, FiStar, FiCheckCircle, FiCalendar, FiShield,
} from "react-icons/fi";
import useDocumentTitle from "../hooks/useDocumentTitle";
import AmbientTravelDecor from "../components/AmbientTravelDecor";

const HOST = "https://" + "images." + "unsplash.com";
const STORY_IMG = HOST + "/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=900&q=80";
const FALLBACK_STORY_IMG = HOST + "/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=900&q=80";

const stats = [
  { value: "20+", label: "Indian Destinations" },
  { value: "75+", label: "Curated Tour Packages" },
  { value: "5", label: "Smart AI Planner Tools" },
  { value: "4.9★", label: "Traveler Satisfaction" },
];

const howItWorks = [
  {
    step: "01",
    icon: FiCpu,
    title: "Tell VoyageAI Your Vibe",
    text: "Enter your interests, travel style, season, and INR budget—or click a quick preset for instant destination scoring.",
  },
  {
    step: "02",
    icon: FiCalendar,
    title: "Get Day-Wise Plans & Gear",
    text: "Receive morning-to-evening itineraries, weather-tailored packing checklists, and local permit/UPI travel tips.",
  },
  {
    step: "03",
    icon: FiCheckCircle,
    title: "Save or Book Verified Tours",
    text: "Save your custom AI plans to your dashboard or book matching guided Indian tour packages in a few clicks.",
  },
];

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

const trustPoints = [
  "Instant zero-latency AI destination matching & INR budget estimates",
  "Curated packages with transparent per-person pricing & seasonal discounts",
  "Dedicated Traveler Dashboard to save AI trips, favorites, and bookings",
  "24/7 WhatsApp & email travel assistance from our Gurugram support desk",
];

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
          VoyageAI blends curated Indian tour packages with smart AI-powered recommendations to help
          travelers discover, plan, and book unforgettable journeys — without the guesswork.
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
      <section className="container-app py-8 relative z-10">
        <div className="card p-6 sm:p-10 grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <img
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
            <ul className="space-y-2 mb-6">
              {trustPoints.map((pt) => (
                <li key={pt} className="flex items-start gap-2 text-xs sm:text-sm text-ink/70">
                  <FiCheckCircle className="text-emerald-600 shrink-0 mt-0.5" size={15} />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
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

      {/* How VoyageAI Works Section */}
      <section className="container-app py-8 relative z-10">
        <div className="text-center max-w-xl mx-auto mb-8">
          <span className="section-eyebrow justify-center">Simple 3-Step Flow</span>
          <h2 className="text-2xl sm:text-3xl font-display font-bold mt-2 text-ink">How VoyageAI Works</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {howItWorks.map((item) => (
            <div key={item.step} className="card p-6 relative overflow-hidden">
              <span className="absolute top-4 right-5 font-display font-bold text-3xl text-ink/5">
                {item.step}
              </span>
              <div className="w-11 h-11 rounded-xl bg-ocean-50 text-ocean-700 flex items-center justify-center mb-4">
                <item.icon size={20} />
              </div>
              <h3 className="font-display font-bold text-base mb-2 text-ink">{item.title}</h3>
              <p className="text-xs sm:text-sm text-ink/60 leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Core Values Section */}
      <section className="container-app py-8 relative z-10">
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

      {/* Bottom CTA Card */}
      <section className="container-app py-8 relative z-10">
        <div className="card p-7 sm:p-10 bg-ocean-gradient text-white flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold bg-white/15 px-3 py-1 rounded-full mb-2">
              <FiShield size={13} /> Verified Indian Tours &amp; Instant AI Planning
            </div>
            <h2 className="text-2xl sm:text-3xl font-display font-bold">
              Ready to plan your next Indian getaway?
            </h2>
            <p className="text-white/75 text-sm mt-1">
              Test our AI Trip Planner for free or explore 75+ curated packages across India.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link to="/ai-planner" className="btn bg-coral-500 hover:bg-coral-600 text-white border-0">
              Launch AI Planner
            </Link>
            <Link to="/destinations" className="btn bg-white text-ocean-700 hover:bg-white/90">
              View Destinations
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
