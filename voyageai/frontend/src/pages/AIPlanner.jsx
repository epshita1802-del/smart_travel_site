import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import {
  FiCompass, FiCalendar, FiPackage, FiInfo, FiMapPin, FiLoader, FiSend,
  FiCheckCircle, FiCopy, FiBookmark, FiTrash2, FiBriefcase,
} from "react-icons/fi";
import useDocumentTitle from "../hooks/useDocumentTitle";
import * as aiService from "../services/aiService";
import * as tourService from "../services/tourService";
import { getErrorMessage } from "../services/api";
import AmbientTravelDecor from "../components/AmbientTravelDecor";
import TourCard from "../components/TourCard";

const tools = [
  { id: "destination", label: "Destination Match", icon: FiCompass },
  { id: "itinerary", label: "Itinerary Builder", icon: FiCalendar },
  { id: "packing", label: "Packing Checklist", icon: FiPackage },
  { id: "tips", label: "Travel Tips", icon: FiInfo },
  { id: "attractions", label: "Nearby Attractions", icon: FiMapPin },
];

const SAMPLE_PRESETS = {
  destination: [
    { label: "Snow & Adventure", data: { interests: "mountains, snow, trekking, paragliding", travelStyle: "friends", budgetLevel: "budget", season: "Winter", tripLengthDays: "4" } },
    { label: "Royal Heritage", data: { interests: "historic sites, palaces, local food, shopping", travelStyle: "family", budgetLevel: "mid-range", season: "October", tripLengthDays: "3" } },
    { label: "Relaxing Beaches", data: { interests: "beaches, water sports, nightlife, local food", travelStyle: "couple", budgetLevel: "mid-range", season: "December", tripLengthDays: "4" } },
  ],
  itinerary: [
    { label: "Manali (3 Days)", data: { destination: "Manali", tripLengthDays: "3", interests: "snow, cafes, waterfalls", pace: "moderate" } },
    { label: "Jaipur (3 Days)", data: { destination: "Jaipur", tripLengthDays: "3", interests: "forts, local food, bazaars", pace: "moderate" } },
    { label: "Leh Ladakh (5 Days)", data: { destination: "Leh Ladakh", tripLengthDays: "5", interests: "mountains, monasteries, lakes", pace: "relaxed" } },
  ],
  packing: [
    { label: "Manali Winter", data: { destination: "Manali", season: "Winter", tripLengthDays: "4", activities: "trekking, snow" } },
    { label: "Goa Beach Trip", data: { destination: "Goa", season: "Summer", tripLengthDays: "4", activities: "beach, swimming" } },
  ],
  tips: [
    { label: "Leh Ladakh", data: { destination: "Leh Ladakh" } },
    { label: "Rishikesh", data: { destination: "Rishikesh" } },
    { label: "Jaipur", data: { destination: "Jaipur" } },
  ],
  attractions: [
    { label: "Munnar & Kerala", data: { destination: "Munnar" } },
    { label: "Goa", data: { destination: "Goa" } },
    { label: "Manali", data: { destination: "Manali" } },
  ],
};

const STORAGE_KEY = "voyageai_saved_trips";

const AIPlanner = () => {
  useDocumentTitle("AI Planner");
  const [activeTool, setActiveTool] = useState("destination");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [relatedTours, setRelatedTours] = useState([]);
  const [savedTrips, setSavedTrips] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    } catch {
      return [];
    }
  });
  const [showSavedDrawer, setShowSavedDrawer] = useState(false);

  const [destForm, setDestForm] = useState({ interests: "", travelStyle: "", budgetLevel: "", season: "", tripLengthDays: "" });
  const [itineraryForm, setItineraryForm] = useState({ destination: "", tripLengthDays: "3", interests: "", pace: "moderate" });
  const [packingForm, setPackingForm] = useState({ destination: "", season: "", tripLengthDays: "4", activities: "" });
  const [tipsForm, setTipsForm] = useState({ destination: "" });
  const [attractionsForm, setAttractionsForm] = useState({ destination: "" });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(savedTrips));
  }, [savedTrips]);

  const switchTool = (id) => {
    setActiveTool(id);
    setResult(null);
    setRelatedTours([]);
  };

  const fetchRelatedPackages = async (toolId, data, payload) => {
    try {
      let queryKeyword = "";
      if (toolId === "destination" && data?.recommendations?.length > 0) {
        queryKeyword = data.recommendations[0].destination.split(/[\s,&]+/)[0];
      } else if (payload?.destination) {
        queryKeyword = payload.destination.split(/[\s,&]+/)[0];
      }

      const tourRes = await tourService.getTours({ search: queryKeyword, limit: 3 });
      if (tourRes?.data?.length > 0) {
        setRelatedTours(tourRes.data.slice(0, 3));
      } else {
        const fallbackRes = await tourService.getTours({ limit: 3 });
        setRelatedTours(fallbackRes?.data?.slice(0, 3) || []);
      }
    } catch {
      setRelatedTours([]);
    }
  };

  const runTool = async (fn, payload, toolOverride = activeTool) => {
    setLoading(true);
    setResult(null);
    setRelatedTours([]);
    try {
      const data = await fn(payload);
      setResult(data);
      fetchRelatedPackages(toolOverride, data, payload);
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const handleSaveTrip = () => {
    if (!result) return;
    let title = "Custom Indian Trip";
    if (activeTool === "destination" && result.recommendations?.[0]) {
      title = `Top Match: ${result.recommendations[0].destination}`;
    } else if (result.destination) {
      title = `${result.destination} (${result.days?.length ? `${result.days.length} Days` : activeTool})`;
    } else if (packingForm.destination) {
      title = `${packingForm.destination} Packing List`;
    }

    const newEntry = {
      id: Date.now(),
      tool: activeTool,
      title,
      savedAt: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
      data: result,
    };

    setSavedTrips((prev) => [newEntry, ...prev]);
    toast.success("Trip saved to My AI Trips!");
  };

  const handleDeleteSaved = (id) => {
    setSavedTrips((prev) => prev.filter((item) => item.id !== id));
    toast.success("Removed saved trip");
  };

  const handleLoadSaved = (entry) => {
    setActiveTool(entry.tool);
    setResult(entry.data);
    setShowSavedDrawer(false);
    fetchRelatedPackages(entry.tool, entry.data, { destination: entry.title });
  };

  const copyChecklist = () => {
    if (!result?.categories) return;
    const text = result.categories
      .map((c) => `${c.category}:\n${c.items.map((item) => `- [ ] ${item}`).join("\n")}`)
      .join("\n\n");
    navigator.clipboard.writeText(text);
    toast.success("Packing checklist copied!");
  };

  return (
    <div className="min-h-screen relative">
      <AmbientTravelDecor />

      <div className="bg-ocean-gradient py-10 relative z-10">
        <div className="container-app text-center text-white">
          <span className="section-eyebrow text-coral-300 justify-center mb-2">Smart Indian Travel Engine</span>
          <h1 className="text-3xl sm:text-4xl font-display font-bold mb-2">Plan your perfect Indian trip with AI</h1>
          <p className="text-white/75 text-sm max-w-xl mx-auto">
            Weighted destination matching, day-wise itineraries, smart packing lists, and matching tour packages — instantly.
          </p>
        </div>
      </div>

      <div className="container-app py-8 relative z-10">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
            {tools.map((t) => (
              <button
                key={t.id}
                onClick={() => switchTool(t.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap transition-colors ${
                  activeTool === t.id ? "bg-coral-500 text-white shadow-glow" : "bg-white text-ink/60 hover:text-ink border border-ink/5"
                }`}
              >
                <t.icon /> {t.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setShowSavedDrawer((v) => !v)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold bg-white border border-ink/10 text-ink hover:border-coral-500 transition-colors"
          >
            <FiBookmark className="text-coral-500" />
            <span>Saved AI Trips ({savedTrips.length})</span>
          </button>
        </div>

        {/* Saved Trips Collapsible Panel */}
        {showSavedDrawer && (
          <div className="card p-5 mb-6 border border-coral-500/20">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-display font-bold text-base text-ink">Your Saved AI Plans</h3>
              <button onClick={() => setShowSavedDrawer(false)} className="text-xs text-ink/50 hover:text-ink">
                Close
              </button>
            </div>
            {savedTrips.length === 0 ? (
              <p className="text-xs text-ink/50">No saved trips yet. Generate any plan below and click "Save Trip".</p>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {savedTrips.map((item) => (
                  <div key={item.id} className="p-3.5 rounded-xl bg-sand-50 border border-ink/5 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => handleLoadSaved(item)}
                      className="text-left flex-1 min-w-0"
                    >
                      <p className="text-xs font-bold text-ink truncate hover:text-coral-600">{item.title}</p>
                      <p className="text-[11px] text-ink/45 capitalize">{item.tool} • {item.savedAt}</p>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteSaved(item.id)}
                      className="text-ink/35 hover:text-red-500 p-1"
                      aria-label="Delete saved trip"
                    >
                      <FiTrash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        <div className="grid lg:grid-cols-[380px_1fr] gap-6 items-start">
          <div className="card p-6">
            {/* Quick-Fill Sample Chips */}
            <div className="mb-4 pb-3 border-b border-ink/5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-ink/40 mb-2">
                Quick Sample Fill
              </p>
              <div className="flex flex-wrap gap-1.5">
                {SAMPLE_PRESETS[activeTool]?.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => {
                      if (activeTool === "destination") {
                        setDestForm(preset.data);
                        runTool(aiService.getDestinationRecommendation, preset.data, "destination");
                      } else if (activeTool === "itinerary") {
                        setItineraryForm(preset.data);
                        runTool(aiService.getItinerary, preset.data, "itinerary");
                      } else if (activeTool === "packing") {
                        setPackingForm(preset.data);
                        runTool(aiService.getPackingChecklist, preset.data, "packing");
                      } else if (activeTool === "tips") {
                        setTipsForm(preset.data);
                        runTool(aiService.getTravelTips, preset.data, "tips");
                      } else if (activeTool === "attractions") {
                        setAttractionsForm(preset.data);
                        runTool(aiService.getNearbyAttractions, preset.data, "attractions");
                      }
                    }}
                    className="text-xs font-medium px-2.5 py-1 rounded-full bg-sand-100 text-ink/70 hover:bg-coral-500 hover:text-white transition-colors"
                  >
                    ✨ {preset.label}
                  </button>
                ))}
              </div>
            </div>

            {activeTool === "destination" && (
              <form onSubmit={(e) => { e.preventDefault(); runTool(aiService.getDestinationRecommendation, destForm); }} className="space-y-4">
                <h2 className="font-display font-semibold text-lg mb-1">Find your destination</h2>
                <div>
                  <label className="label">Your interests</label>
                  <textarea required rows={3} value={destForm.interests} onChange={(e) => setDestForm({ ...destForm, interests: e.target.value })} placeholder="e.g. snow, trekking, heritage forts, beaches, local food" className="input-field resize-none" />
                </div>
                <div>
                  <label className="label">Travel style</label>
                  <select value={destForm.travelStyle} onChange={(e) => setDestForm({ ...destForm, travelStyle: e.target.value })} className="input-field">
                    <option value="">Select style</option>
                    <option value="solo">Solo</option>
                    <option value="couple">Couple / Honeymoon</option>
                    <option value="family">Family</option>
                    <option value="friends">Friends group</option>
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="label">Budget level</label>
                    <select value={destForm.budgetLevel} onChange={(e) => setDestForm({ ...destForm, budgetLevel: e.target.value })} className="input-field">
                      <option value="">Any</option>
                      <option value="budget">Budget (₹2k–3k/day)</option>
                      <option value="mid-range">Mid-range (₹3k–5k/day)</option>
                      <option value="luxury">Luxury (₹5k+/day)</option>
                    </select>
                  </div>
                  <div>
                    <label className="label">Trip length</label>
                    <input type="number" min={1} value={destForm.tripLengthDays} onChange={(e) => setDestForm({ ...destForm, tripLengthDays: e.target.value })} placeholder="Days" className="input-field" />
                  </div>
                </div>
                <div>
                  <label className="label">Preferred season</label>
                  <input value={destForm.season} onChange={(e) => setDestForm({ ...destForm, season: e.target.value })} placeholder="e.g. Winter, Monsoon, October" className="input-field" />
                </div>
                <button type="submit" disabled={loading} className="btn-primary w-full">
                  {loading ? <FiLoader className="animate-spin" /> : <FiSend />} Get Recommendations
                </button>
              </form>
            )}

            {activeTool === "itinerary" && (
              <form onSubmit={(e) => { e.preventDefault(); runTool(aiService.getItinerary, itineraryForm); }} className="space-y-4">
                <h2 className="font-display font-semibold text-lg mb-1">Build a day-wise itinerary</h2>
                <div>
                  <label className="label">Destination</label>
                  <input required value={itineraryForm.destination} onChange={(e) => setItineraryForm({ ...itineraryForm, destination: e.target.value })} placeholder="e.g. Manali, Jaipur, Goa, Munnar" className="input-field" />
                </div>
                <div>
                  <label className="label">Trip length (days)</label>
                  <input required type="number" min={1} max={15} value={itineraryForm.tripLengthDays} onChange={(e) => setItineraryForm({ ...itineraryForm, tripLengthDays: e.target.value })} className="input-field" />
                </div>
                <div>
                  <label className="label">Interests</label>
                  <input value={itineraryForm.interests} onChange={(e) => setItineraryForm({ ...itineraryForm, interests: e.target.value })} placeholder="e.g. temples, snow, cafes, nightlife" className="input-field" />
                </div>
                <div>
                  <label className="label">Pace</label>
                  <select value={itineraryForm.pace} onChange={(e) => setItineraryForm({ ...itineraryForm, pace: e.target.value })} className="input-field">
                    <option value="relaxed">Relaxed</option>
                    <option value="moderate">Moderate</option>
                    <option value="packed">Packed</option>
                  </select>
                </div>
                <button type="submit" disabled={loading} className="btn-primary w-full">
                  {loading ? <FiLoader className="animate-spin" /> : <FiSend />} Generate Itinerary
                </button>
              </form>
            )}

            {activeTool === "packing" && (
              <form onSubmit={(e) => { e.preventDefault(); runTool(aiService.getPackingChecklist, packingForm); }} className="space-y-4">
                <h2 className="font-display font-semibold text-lg mb-1">Generate a packing checklist</h2>
                <div>
                  <label className="label">Destination</label>
                  <input required value={packingForm.destination} onChange={(e) => setPackingForm({ ...packingForm, destination: e.target.value })} placeholder="e.g. Leh Ladakh, Goa, Manali" className="input-field" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="label">Season</label>
                    <input value={packingForm.season} onChange={(e) => setPackingForm({ ...packingForm, season: e.target.value })} placeholder="e.g. Winter" className="input-field" />
                  </div>
                  <div>
                    <label className="label">Trip length</label>
                    <input type="number" min={1} value={packingForm.tripLengthDays} onChange={(e) => setPackingForm({ ...packingForm, tripLengthDays: e.target.value })} placeholder="Days" className="input-field" />
                  </div>
                </div>
                <div>
                  <label className="label">Planned activities</label>
                  <input value={packingForm.activities} onChange={(e) => setPackingForm({ ...packingForm, activities: e.target.value })} placeholder="e.g. trekking, rafting, sightseeing" className="input-field" />
                </div>
                <button type="submit" disabled={loading} className="btn-primary w-full">
                  {loading ? <FiLoader className="animate-spin" /> : <FiSend />} Generate Checklist
                </button>
              </form>
            )}

            {activeTool === "tips" && (
              <form onSubmit={(e) => { e.preventDefault(); runTool(aiService.getTravelTips, tipsForm); }} className="space-y-4">
                <h2 className="font-display font-semibold text-lg mb-1">Get local travel tips</h2>
                <div>
                  <label className="label">Destination</label>
                  <input required value={tipsForm.destination} onChange={(e) => setTipsForm({ destination: e.target.value })} placeholder="e.g. Rishikesh, Leh Ladakh, Jaipur" className="input-field" />
                </div>
                <button type="submit" disabled={loading} className="btn-primary w-full">
                  {loading ? <FiLoader className="animate-spin" /> : <FiSend />} Get Travel Tips
                </button>
              </form>
            )}

            {activeTool === "attractions" && (
              <form onSubmit={(e) => { e.preventDefault(); runTool(aiService.getNearbyAttractions, attractionsForm); }} className="space-y-4">
                <h2 className="font-display font-semibold text-lg mb-1">Discover nearby attractions</h2>
                <div>
                  <label className="label">Destination</label>
                  <input required value={attractionsForm.destination} onChange={(e) => setAttractionsForm({ destination: e.target.value })} placeholder="e.g. Munnar, Goa, Manali" className="input-field" />
                </div>
                <button type="submit" disabled={loading} className="btn-primary w-full">
                  {loading ? <FiLoader className="animate-spin" /> : <FiSend />} Find Attractions
                </button>
              </form>
            )}
          </div>

          <div className="space-y-6">
            <AnimatePresence mode="wait">
              {loading && (
                <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="card p-16 flex flex-col items-center justify-center text-center">
                  <FiLoader className="animate-spin text-coral-500 mb-4" size={32} />
                  <p className="text-ink/50 text-sm">Analyzing Indian destinations & routes...</p>
                </motion.div>
              )}

              {!loading && !result && (
                <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="card p-8 sm:p-10">
                  <div className="flex flex-col items-center text-center max-w-md mx-auto">
                    <div className="w-14 h-14 rounded-2xl bg-coral-50 text-coral-500 flex items-center justify-center mb-4">
                      <FiCompass size={28} />
                    </div>
                    <h3 className="font-display font-bold text-lg text-ink">Ready to Plan Your Indian Journey</h3>
                    <p className="text-ink/50 text-sm mt-1.5">
                      Click any <span className="font-semibold text-coral-600">✨ Quick Sample Fill</span> chip on the left for instant results, or enter your own preferences.
                    </p>
                    <div className="grid grid-cols-3 gap-3 w-full mt-6 pt-6 border-t border-ink/5 text-left">
                      <div className="p-3 rounded-xl bg-sand-50">
                        <p className="text-xs font-bold text-ink">Smart Scoring</p>
                        <p className="text-[11px] text-ink/50 mt-0.5">Matches interests, season & INR budget</p>
                      </div>
                      <div className="p-3 rounded-xl bg-sand-50">
                        <p className="text-xs font-bold text-ink">Day-by-Day</p>
                        <p className="text-[11px] text-ink/50 mt-0.5">Morning, afternoon & evening plans</p>
                      </div>
                      <div className="p-3 rounded-xl bg-sand-50">
                        <p className="text-xs font-bold text-ink">Bookable Tours</p>
                        <p className="text-[11px] text-ink/50 mt-0.5">Shows matching Indian tour packages</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {!loading && result && (
                <motion.div key="result-wrapper" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                  {/* Action Bar: Save Trip + Copy */}
                  <div className="card p-3.5 flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs font-semibold text-ink/60">
                      ✨ AI Plan Generated • Ready to save or book
                    </span>
                    <div className="flex items-center gap-2">
                      {activeTool === "packing" && (
                        <button type="button" onClick={copyChecklist} className="btn-outline !py-1.5 !px-3.5 text-xs">
                          <FiCopy size={13} /> Copy Checklist
                        </button>
                      )}
                      <button type="button" onClick={handleSaveTrip} className="btn-primary !py-1.5 !px-4 text-xs">
                        <FiBookmark size={13} /> Save Trip
                      </button>
                    </div>
                  </div>

                  {activeTool === "destination" && (
                    <div className="grid sm:grid-cols-2 gap-5">
                      {result.recommendations?.map((r, i) => (
                        <div key={i} className="card p-5 flex flex-col justify-between">
                          <div>
                            <div className="flex items-start justify-between gap-2 mb-2">
                              <h3 className="font-display font-bold text-lg text-ink">{r.destination}</h3>
                              {r.matchScore && (
                                <span className="badge bg-emerald-50 text-emerald-700 shrink-0 font-bold">
                                  {r.matchScore}% Match
                                </span>
                              )}
                            </div>
                            <p className="text-sm text-ink/65 leading-relaxed">{r.reason}</p>
                          </div>
                          {(r.bestTimeToVisit || r.estimatedBudgetINR) && (
                            <div className="mt-4 pt-3 border-t border-ink/5 flex flex-wrap items-center justify-between gap-2 text-xs text-ink/55">
                              {r.bestTimeToVisit && <span>🗓️ {r.bestTimeToVisit}</span>}
                              {r.estimatedBudgetINR && (
                                <span className="font-bold text-ocean-700">
                                  ~₹{r.estimatedBudgetINR.toLocaleString("en-IN")}
                                </span>
                              )}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {activeTool === "itinerary" && (
                    <div className="space-y-4">
                      {result.days?.map((day) => (
                        <div key={day.day} className="card p-6">
                          <div className="flex items-center gap-3 mb-4">
                            <div className="w-9 h-9 rounded-full bg-coral-500 text-white flex items-center justify-center font-bold text-sm shrink-0">{day.day}</div>
                            <h3 className="font-display font-semibold text-lg">{day.title}</h3>
                          </div>
                          <div className="space-y-2.5 pl-12">
                            <p className="text-sm"><span className="font-semibold text-ocean-700">Morning: </span><span className="text-ink/65">{day.morning}</span></p>
                            <p className="text-sm"><span className="font-semibold text-ocean-700">Afternoon: </span><span className="text-ink/65">{day.afternoon}</span></p>
                            <p className="text-sm"><span className="font-semibold text-ocean-700">Evening: </span><span className="text-ink/65">{day.evening}</span></p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {activeTool === "packing" && (
                    <div className="grid sm:grid-cols-2 gap-5">
                      {result.categories?.map((cat) => (
                        <div key={cat.category} className="card p-5">
                          <h3 className="font-semibold mb-3 text-ink">{cat.category}</h3>
                          <ul className="space-y-2">
                            {cat.items?.map((item, i) => (
                              <li key={i} className="text-sm text-ink/65 flex items-start gap-2">
                                <input type="checkbox" className="accent-coral-500 rounded mt-1" /> <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}

                  {activeTool === "tips" && (
                    <div className="space-y-3">
                      {result.tips?.map((t, i) => (
                        <div key={i} className="card p-5 flex items-start gap-4">
                          <span className="badge bg-coral-50 text-coral-700 h-fit shrink-0 font-semibold">{t.category}</span>
                          <p className="text-sm text-ink/65 leading-relaxed">{t.tip}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {activeTool === "attractions" && (
                    <div className="grid sm:grid-cols-2 gap-5">
                      {result.attractions?.map((a, i) => (
                        <div key={i} className="card p-5">
                          <div className="flex items-center justify-between gap-2 mb-2">
                            <h3 className="font-semibold text-ink">{a.name}</h3>
                            <span className="badge bg-ocean-50 text-ocean-700 capitalize shrink-0">{a.type}</span>
                          </div>
                          <p className="text-xs text-coral-600 font-medium mb-2 flex items-center gap-1">
                            <FiCheckCircle size={12} /> {a.distanceFromCenter}
                          </p>
                          <p className="text-sm text-ink/65 leading-relaxed">{a.description}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Matching Bookable Tour Packages Section */}
                  {relatedTours.length > 0 && (
                    <div className="pt-4 border-t border-ink/10">
                      <div className="flex items-center gap-2 mb-4">
                        <FiBriefcase className="text-coral-500" />
                        <h3 className="font-display font-bold text-lg text-ink">
                          Matching Bookable Tour Packages
                        </h3>
                      </div>
                      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
                        {relatedTours.map((tour) => (
                          <TourCard key={tour._id} tour={tour} />
                        ))}
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIPlanner;
