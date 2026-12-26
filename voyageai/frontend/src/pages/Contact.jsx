import { useState } from "react";
import toast from "react-hot-toast";
import { FiMapPin, FiMail, FiPhone, FiSend, FiLoader, FiClock, FiExternalLink } from "react-icons/fi";
import { FaWhatsapp, FaInstagram, FaFacebookF } from "react-icons/fa";
import useDocumentTitle from "../hooks/useDocumentTitle";
import * as contactService from "../services/contactService";
import { getErrorMessage } from "../services/api";
import AmbientTravelDecor from "../components/AmbientTravelDecor";

const waUrlObj = new URL("https://whatsapp.com");
waUrlObj.pathname = "/send";
waUrlObj.searchParams.set("phone", "916545646534");
waUrlObj.searchParams.set("text", "Hi VoyageAI! I would like to inquire about an Indian tour package.");
const WHATSAPP_URL = waUrlObj.toString();

const QUICK_TOPICS = [
  {
    label: "Custom Indian Tour",
    subject: "Custom Indian Tour Package Inquiry",
    message: "Hi VoyageAI team, I'd like to customize a 5-day family itinerary for Himachal / Kerala. Please share available dates and pricing.",
  },
  {
    label: "Booking & Payment",
    subject: "Question About Tour Booking & Cancellation",
    message: "Hello! Could you clarify the cancellation policy and group discount options for upcoming weekend packages?",
  },
  {
    label: "AI Trip Planner",
    subject: "Feedback & Help with AI Trip Planner",
    message: "Hi team, I was testing the VoyageAI Trip Planner and wanted to ask about saving multi-city Indian routes.",
  },
  {
    label: "Group Discount",
    subject: "Corporate / Friends Group Travel Quote",
    message: "Hi! We are a group of 8 travelers looking for a guided package to Leh Ladakh or Jaipur next month.",
  },
];

const SOCIAL_LINKS = [
  {
    name: "WhatsApp",
    handle: "+91 65456 46534",
    href: WHATSAPP_URL,
    icon: FaWhatsapp,
    badgeClass: "bg-emerald-50 text-emerald-600 group-hover:bg-emerald-500 group-hover:text-white",
  },
  {
    name: "Instagram",
    handle: "@voyageai.in",
    href: "https://instagram.com",
    icon: FaInstagram,
    badgeClass: "bg-pink-50 text-pink-600 group-hover:bg-pink-500 group-hover:text-white",
  },
  {
    name: "Facebook",
    handle: "VoyageAI India",
    href: "https://facebook.com",
    icon: FaFacebookF,
    badgeClass: "bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white",
  },
];

const Contact = () => {
  useDocumentTitle("Contact Us");
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await contactService.submitContactMessage(form);
      toast.success("Message sent! We'll get back to you within 24 hours.");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container-app py-8 relative">
      <AmbientTravelDecor />

      <div className="text-center max-w-xl mx-auto mb-8 relative z-10">
        <span className="section-eyebrow justify-center">Get in touch</span>
        <h1 className="text-3xl sm:text-4xl font-display font-bold mt-2">Contact Us</h1>
        <p className="text-ink/50 text-sm mt-2">
          Have a question about a booking, custom Indian itinerary, or destination? Reach out anytime.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6 items-start relative z-10">
        {/* Left Column: Contact Details + Support Hours + Working Social Links */}
        <div className="space-y-4">
          {[
            { icon: FiMapPin, title: "Our office", text: "5th Floor, Tower B, Cyber City, Phase 3, Gurugram, Haryana, 122002, India" },
            { icon: FiMail, title: "Email us", text: "hello@voyageai.com" },
            { icon: FiPhone, title: "Call us", text: "+91 65456 46534" },
          ].map((item) => (
            <div key={item.title} className="card p-4 flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-coral-50 text-coral-600 flex items-center justify-center shrink-0">
                <item.icon size={18} />
              </div>
              <div>
                <p className="font-semibold text-sm">{item.title}</p>
                <p className="text-ink/60 text-xs mt-0.5 leading-relaxed">{item.text}</p>
              </div>
            </div>
          ))}

          {/* Support Hours Card */}
          <div className="card p-4 flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-ocean-50 text-ocean-700 flex items-center justify-center shrink-0">
              <FiClock size={18} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <p className="font-semibold text-sm">Support Hours</p>
                <span className="text-[10px] font-semibold bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full">
                  Online
                </span>
              </div>
              <p className="text-ink/60 text-xs mt-0.5">Mon – Sat: 9:00 AM – 8:00 PM IST</p>
              <p className="text-ink/40 text-[11px] mt-0.5">Avg. response time under 2 hours</p>
            </div>
          </div>

          {/* Working WhatsApp, Instagram & Facebook Links */}
          <div className="card p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-ink/50 mb-3">
              Connect Instantly
            </p>
            <div className="grid grid-cols-3 gap-2.5">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col items-center justify-center p-2.5 rounded-xl border border-ink/5 hover:border-ink/15 transition-all text-center bg-sand-50/50 hover:bg-white"
                >
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors mb-1.5 ${s.badgeClass}`}>
                    <s.icon size={16} />
                  </div>
                  <span className="text-xs font-semibold text-ink flex items-center gap-1">
                    {s.name} <FiExternalLink size={10} className="opacity-40" />
                  </span>
                  <span className="text-[10px] text-ink/45 truncate w-full">{s.handle}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Message Form */}
        <form onSubmit={handleSubmit} className="lg:col-span-2 card p-6 sm:p-8 space-y-4">
          <div className="border-b border-ink/5 pb-4">
            <h2 className="font-display font-bold text-xl text-ink">Send us a message</h2>
            <p className="text-xs text-ink/50 mt-1">
              Pick a quick topic below to auto-fill or write your custom message.
            </p>
            <div className="flex flex-wrap gap-2 mt-3">
              {QUICK_TOPICS.map((topic) => (
                <button
                  key={topic.label}
                  type="button"
                  onClick={() =>
                    setForm((prev) => ({
                      ...prev,
                      subject: topic.subject,
                      message: topic.message,
                    }))
                  }
                  className="text-xs font-medium px-3 py-1 rounded-full bg-sand-100 text-ink/70 hover:bg-coral-500 hover:text-white transition-colors"
                >
                  + {topic.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="label">Full name</label>
              <input
                required
                placeholder="e.g. Aarav Sharma"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="input-field"
              />
            </div>
            <div>
              <label className="label">Email address</label>
              <input
                type="email"
                required
                placeholder="e.g. aarav@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="input-field"
              />
            </div>
          </div>

          <div>
            <label className="label">Subject</label>
            <input
              required
              placeholder="How can we help with your trip?"
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              className="input-field"
            />
          </div>

          <div>
            <label className="label">Message</label>
            <textarea
              required
              rows={5}
              placeholder="Tell us about your preferred destination, travel dates, or questions..."
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="input-field resize-none"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <button type="submit" disabled={submitting} className="btn-primary">
              {submitting ? <FiLoader className="animate-spin" /> : <FiSend />} Send Message
            </button>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 px-4 py-2.5 rounded-full transition-colors"
            >
              <FaWhatsapp size={15} /> Prefer WhatsApp? Chat Now
            </a>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Contact;
