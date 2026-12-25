import { Link } from "react-router-dom";
import { FiInstagram, FiTwitter, FiFacebook, FiMapPin, FiMail, FiPhone } from "react-icons/fi";

const Footer = () => {
  return (
    <footer className="bg-ink text-white mt-12">
      <div className="container-app py-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2.5">
            <div className="w-8 h-8 rounded-lg bg-sunset-gradient flex items-center justify-center font-display font-bold text-base">V</div>
            <span className="font-display font-bold text-lg">VoyageAI</span>
          </div>
          <p className="text-white/50 text-xs leading-relaxed">
            Smart Indian tour booking &amp; AI trip planner. Discover destinations and build custom itineraries effortlessly.
          </p>
          <div className="flex gap-2.5 mt-3">
            {[FiInstagram, FiTwitter, FiFacebook].map((Icon, i) => (
              <a key={i} href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-coral-500 transition-colors">
                <Icon size={14} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-semibold mb-2.5 text-xs uppercase tracking-wider text-white/70">Explore</h4>
          <ul className="space-y-1.5 text-xs text-white/50">
            <li><Link to="/destinations" className="hover:text-coral-400">Destinations</Link></li>
            <li><Link to="/packages" className="hover:text-coral-400">Tour Packages</Link></li>
            <li><Link to="/ai-planner" className="hover:text-coral-400">AI Trip Planner</Link></li>
            <li><Link to="/about" className="hover:text-coral-400">About Us</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-2.5 text-xs uppercase tracking-wider text-white/70">Support</h4>
          <ul className="space-y-1.5 text-xs text-white/50">
            <li><Link to="/contact" className="hover:text-coral-400">Contact Us</Link></li>
            <li><Link to="/dashboard/bookings" className="hover:text-coral-400">My Bookings</Link></li>
            <li><Link to="/about" className="hover:text-coral-400">Terms of Service</Link></li>
            <li><Link to="/about" className="hover:text-coral-400">Privacy Policy</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-2.5 text-xs uppercase tracking-wider text-white/70">Contact</h4>
          <ul className="space-y-1.5 text-xs text-white/50">
            <li className="flex items-center gap-2"><FiMapPin size={13} /> Connaught Place, New Delhi, India</li>
            <li className="flex items-center gap-2"><FiMail size={13} /> hello@voyageai.in</li>
            <li className="flex items-center gap-2"><FiPhone size={13} /> +91 98765 43210</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-app py-3.5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/40">
          <p>© {new Date().getFullYear()} VoyageAI. All rights reserved.</p>
          <p>Built with React, Node.js, MongoDB &amp; Smart Travel Engine</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
