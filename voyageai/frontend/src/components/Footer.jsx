import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { FiInstagram, FiTwitter, FiFacebook, FiMapPin, FiMail, FiPhone } from "react-icons/fi";

const Footer = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return (
    <footer
      style={{ backgroundColor: "#14181F" }}
      className="relative z-10 bg-ink text-white mt-10"
    >
      <div className="container-app py-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className="w-7 h-7 rounded-lg bg-sunset-gradient flex items-center justify-center font-display font-bold text-sm">V</div>
            <span className="font-display font-bold text-base">VoyageAI</span>
          </div>
          <p className="text-white/60 text-xs leading-relaxed">
            Smart tour booking powered by AI. Discover destinations, plan itineraries, and book unforgettable journeys.
          </p>
          <div className="flex gap-2 mt-2.5">
            {[FiInstagram, FiTwitter, FiFacebook].map((Icon, i) => (
              <a key={i} href="#" className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center hover:bg-coral-500 transition-colors">
                <Icon size={13} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-semibold mb-2 text-xs uppercase tracking-wider text-white/80">Explore</h4>
          <ul className="space-y-1 text-xs text-white/60">
            <li><Link to="/destinations" className="hover:text-coral-400">Destinations</Link></li>
            <li><Link to="/packages" className="hover:text-coral-400">Tour Packages</Link></li>
            <li><Link to="/ai-planner" className="hover:text-coral-400">AI Trip Planner</Link></li>
            <li><Link to="/about" className="hover:text-coral-400">About Us</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-2 text-xs uppercase tracking-wider text-white/80">Support</h4>
          <ul className="space-y-1 text-xs text-white/60">
            <li><Link to="/contact" className="hover:text-coral-400">Contact Us</Link></li>
            <li><Link to="/dashboard/bookings" className="hover:text-coral-400">My Bookings</Link></li>
            <li><Link to="/about" className="hover:text-coral-400">Terms of Service</Link></li>
            <li><Link to="/about" className="hover:text-coral-400">Privacy Policy</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-2 text-xs uppercase tracking-wider text-white/80">Contact</h4>
          <ul className="space-y-1.5 text-xs text-white/60">
            <li className="flex items-start gap-2">
              <FiMapPin size={13} className="shrink-0 mt-0.5 text-coral-400" />
              <span>5th Floor, Tower B, Cyber City, Phase 3, Gurugram, Haryana, 122002, India</span>
            </li>
            <li className="flex items-center gap-2">
              <FiMail size={13} className="shrink-0 text-coral-400" />
              <span>hello@voyageai.com</span>
            </li>
            <li className="flex items-center gap-2">
              <FiPhone size={13} className="shrink-0 text-coral-400" />
              <span>+91 65456 46534</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-app py-3 flex flex-col sm:flex-row items-center justify-between gap-1 text-[11px] text-white/50">
          <p>© {new Date().getFullYear()} VoyageAI. All rights reserved.</p>
          <p>Built with React, Node.js, MongoDB &amp; Smart AI</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
