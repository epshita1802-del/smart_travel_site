import { Link } from "react-router-dom";
import {
  FiCpu, FiCompass, FiShield, FiCalendar, FiTag, FiCreditCard, FiArrowRight, FiCheck,
} from "react-icons/fi";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { useSeasonalTheme } from "../context/SeasonalThemeContext";
import { FestiveSectionSticker } from "../components/FestiveDecor";

const HIGHLIGHTS = [
  {
    icon: FiCpu,
    title: "AI Travel & Budget Engine",
    text: "Instant destination matching, day-wise Indian itineraries, INR budget breakdowns, and weather-aware packing lists.",
  },
  {
    icon: FiCalendar,
    title: "28-Theme Indian Festival & Seasonal Engine",
    text: "Automatically adapts colors, custom festive backgrounds, and promo banners across 15 Indian festivals, 5 seasons, and 8 global occasions.",
  },
  {
    icon: FiTag,
    title: "Solo, Couple & Family Smart Discounts",
    text: "Dynamic group tier pricing with server-verified festive promo codes and destination-specific special offers.",
  },
  {
    icon: FiCreditCard,
    title: "VoyagePay Checkout & Instant Receipts",
    text: "Seamless UPI, Card, NetBanking, and Pay-Later checkout with automated HTML email booking confirmations.",
  },
];

const TECH_STACK = [
  "React 18 + Vite + Tailwind CSS",
  "Framer Motion & Custom SVG Decor",
  "Node.js + Express REST API",
  "MongoDB Atlas + Mongoose ODM",
  "JWT Role-Based Auth (User, Demo Admin & Super Admin)",
  "Nodemailer HTML Receipt Mailer",
];

const About = () => {
  useDocumentTitle("About");
  const { currentTheme } = useSeasonalTheme();

  return (
    <div className="container-app py-12 space-y-10 relative z-10">
      {/* Main Intro Card */}
      <div className="card bg-white/95 backdrop-blur-md p-8 sm:p-12 shadow-xl border border-ink/10">
        <span className="section-eyebrow">
          <FiCompass /> About VoyageAI
        </span>
        <h1 className="text-3xl sm:text-5xl font-display font-bold text-ink mt-2 mb-4 text-balance">
          Reimagining Indian travel with AI &amp; cultural warmth
          <FestiveSectionSticker />
        </h1>
        <p className="text-ink/75 text-base sm:text-lg max-w-3xl leading-relaxed">
          VoyageAI is a full-stack smart travel booking and itinerary planning platform built for
          exploring Incredible India—from Himalayan snow valleys in Gulmarg and Manali to royal
          Rajasthan heritage circuits, Kerala backwaters, and tropical Andaman islands.
        </p>

        {currentTheme?.isFestive && (
          <div className="mt-6 p-4 rounded-2xl bg-sand-50 border border-ink/10 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-coral-600">
                Active Celebration • {currentTheme.name}
              </p>
              <p className="text-sm font-semibold text-ink mt-0.5">{currentTheme.wish}</p>
            </div>
            <Link to="/offers" className="btn-primary !py-2 !px-4 text-xs">
              Explore {currentTheme.promoCode} Deals <FiArrowRight />
            </Link>
          </div>
        )}
      </div>

      {/* 4 Core Platform Pillars */}
      <div className="grid sm:grid-cols-2 gap-6">
        {HIGHLIGHTS.map((item) => (
          <div
            key={item.title}
            className="card bg-white/95 backdrop-blur-md p-6 sm:p-7 shadow-xl border border-ink/10"
          >
            <div
              style={{ backgroundColor: "var(--theme-primary)" }}
              className="w-11 h-11 rounded-2xl text-white flex items-center justify-center mb-4 shadow-sm"
            >
              <item.icon size={20} />
            </div>
            <h2 className="font-display font-bold text-xl text-ink mb-2">{item.title}</h2>
            <p className="text-sm text-ink/70 leading-relaxed">{item.text}</p>
          </div>
        ))}
      </div>

      {/* Architecture & CTA Card */}
      <div className="card bg-white/95 backdrop-blur-md p-8 sm:p-10 shadow-xl border border-ink/10 grid lg:grid-cols-[1.2fr_0.8fr] gap-8 items-center">
        <div>
          <span className="section-eyebrow">
            <FiShield /> Full-Stack Architecture
          </span>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-ink mt-2 mb-4">
            Built for speed, security &amp; festive personalization
          </h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {TECH_STACK.map((tech) => (
              <div key={tech} className="flex items-center gap-2.5 text-sm text-ink/80 font-medium">
                <FiCheck className="text-ocean-600 shrink-0" />
                <span>{tech}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-sand-50 border border-ink/10 space-y-4">
          <h3 className="font-display font-bold text-xl text-ink">Ready to plan your next trip?</h3>
          <p className="text-sm text-ink/65">
            Try the instant AI itinerary generator or browse curated Indian tour packages with live
            festive discounts.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <Link to="/ai-planner" className="btn-primary">
              Try AI Planner <FiArrowRight />
            </Link>
            <Link to="/packages" className="btn-outline">
              Browse Packages
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
