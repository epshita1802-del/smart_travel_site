import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { FiTag, FiPlus, FiTrash2, FiCheck, FiCalendar, FiUsers } from "react-icons/fi";
import { THEMES } from "../../../utils/themes";
import { useSeasonalTheme } from "../../../context/SeasonalThemeContext";
import * as destinationService from "../../../services/destinationService";
import api, { getErrorMessage } from "../../../services/api";
import Loader from "../../../components/Loader";

const CATEGORIES = ["All", "Default", "Indian Festival", "Seasonal", "Occasion"];

const emptyOffer = {
  title: "",
  description: "",
  promoLabel: "Festival Offer",
  promoCode: "",
  themeKey: "all",
  applyToAllDestinations: true,
  destinations: [],
  discountType: "percentage",
  discountValue: 20,
  solo: 15,
  couple: 20,
  family: 25,
  startDate: new Date().toISOString().split("T")[0],
  expiryDate: new Date(Date.now() + 30 * 86400000).toISOString().split("T")[0],
  isActive: true,
};

const ManageOffers = () => {
  const { themeId, setThemeId, refreshOffers } = useSeasonalTheme();
  const [themeFilter, setThemeFilter] = useState("All");
  const [offers, setOffers] = useState([]);
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState(emptyOffer);

  const loadData = async () => {
    setLoading(true);
    try {
      const [offerRes, destRes] = await Promise.all([
        api.get("/offers"),
        destinationService.getDestinations({ limit: 100 }),
      ]);
      setOffers(offerRes.data?.data || []);
      setDestinations(destRes.data || []);
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCreateOffer = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        title: form.title,
        description: form.description,
        promoLabel: form.promoLabel,
        promoCode: form.promoCode.toUpperCase(),
        themeKey: form.themeKey,
        applyToAllDestinations: form.applyToAllDestinations,
        destinations: form.applyToAllDestinations ? [] : form.destinations,
        discountType: form.discountType,
        discountValue: Number(form.discountValue),
        categoryDiscounts: {
          solo: Number(form.solo),
          couple: Number(form.couple),
          family: Number(form.family),
        },
        startDate: form.startDate,
        expiryDate: form.expiryDate,
        isActive: form.isActive,
      };
      await api.post("/offers", payload);
      toast.success("Promotional offer created!");
      setForm(emptyOffer);
      await Promise.all([loadData(), refreshOffers()]);
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const handleToggleActive = async (offer) => {
    try {
      await api.put(`/offers/${offer._id}`, { isActive: !offer.isActive });
      toast.success(offer.isActive ? "Offer paused" : "Offer activated");
      await Promise.all([loadData(), refreshOffers()]);
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  const handleDeleteOffer = async (id) => {
    try {
      await api.delete(`/offers/${id}`);
      toast.success("Offer deleted");
      await Promise.all([loadData(), refreshOffers()]);
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  const toggleDestination = (destId) => {
    setForm((prev) => ({
      ...prev,
      destinations: prev.destinations.includes(destId)
        ? prev.destinations.filter((id) => id !== destId)
        : [...prev.destinations, destId],
    }));
  };

  const themeList = Object.values(THEMES).filter(
    (t) => themeFilter === "All" || t.category === themeFilter
  );

  if (loading) return <Loader full />;

  return (
    <div className="space-y-8">
      {/* Section 1: 28-Theme Studio */}
      <div className="card p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <h2 className="font-display font-bold text-xl text-ink">
              Website Theme Collection (28 Festivals, Seasons &amp; Occasions)
            </h2>
            <p className="text-xs text-ink/55 mt-0.5">
              Select any theme to transform site colors, backgrounds, particles, festive wishes, and the Navbar Offers tab.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setThemeFilter(cat)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                  themeFilter === cat
                    ? "bg-ocean-700 text-white"
                    : "bg-sand-100 text-ink/65 hover:text-ink"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 max-h-[420px] overflow-y-auto pr-1">
          {themeList.map((theme) => {
            const active = themeId === theme.id;
            return (
              <button
                key={theme.id}
                type="button"
                onClick={() => {
                  setThemeId(theme.id);
                  toast.success(`Theme switched to ${theme.name}`);
                }}
                className={`p-3.5 rounded-2xl border text-left transition-all ${
                  active
                    ? "border-coral-500 bg-coral-50/40 shadow-sm"
                    : "border-ink/10 bg-white hover:border-ink/25"
                }`}
              >
                <div
                  style={{ background: theme.colors.bannerBg }}
                  className="h-2.5 w-full rounded-full mb-2.5"
                />
                <div className="flex items-start justify-between gap-2">
                  <p className="font-display font-bold text-xs text-ink leading-snug">
                    {theme.sticker ? `${theme.sticker} ` : ""}
                    {theme.name}
                  </p>
                  {active && (
                    <span className="w-4 h-4 rounded-full bg-coral-500 text-white flex items-center justify-center shrink-0">
                      <FiCheck size={10} />
                    </span>
                  )}
                </div>
                <p className="text-[10px] text-ink/50 mt-1">
                  {theme.isFestive
                    ? `${theme.category} • ${theme.promoCode} (${theme.discountPercent}% OFF)`
                    : "Clean default site theme"}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Section 2: Create Promotional Offer & Category Discounts */}
      <form onSubmit={handleCreateOffer} className="card p-6 space-y-5">
        <div className="flex items-center gap-2 border-b border-ink/5 pb-3">
          <FiPlus className="text-coral-500" size={18} />
          <h2 className="font-display font-bold text-xl text-ink">
            Create Special Offer &amp; Group Discounts
          </h2>
        </div>

        <div className="grid sm:grid-cols-3 gap-4">
          <div>
            <label className="label">Offer Title</label>
            <input
              required
              placeholder="e.g. Diwali Royal Rajasthan Sale"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="input-field"
            />
          </div>
          <div>
            <label className="label">Badge Label</label>
            <input
              required
              placeholder="e.g. Festival Offer / Winter Deal"
              value={form.promoLabel}
              onChange={(e) => setForm({ ...form, promoLabel: e.target.value })}
              className="input-field"
            />
          </div>
          <div>
            <label className="label">Promo Code</label>
            <input
              required
              placeholder="e.g. DIWALI25"
              value={form.promoCode}
              onChange={(e) => setForm({ ...form, promoCode: e.target.value.toUpperCase() })}
              className="input-field uppercase"
            />
          </div>
        </div>

        <div>
          <label className="label">Description &amp; Conditions</label>
          <input
            required
            placeholder="e.g. Valid on 3+ night bookings across selected Indian destinations."
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="input-field"
          />
        </div>

        <div className="grid sm:grid-cols-4 gap-4">
          <div>
            <label className="label">Connected Theme</label>
            <select
              value={form.themeKey}
              onChange={(e) => setForm({ ...form, themeKey: e.target.value })}
              className="input-field"
            >
              <option value="all">All Active Themes</option>
              {Object.values(THEMES)
                .filter((t) => t.id !== "default")
                .map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name}
                  </option>
                ))}
            </select>
          </div>
          <div>
            <label className="label">Discount Type</label>
            <select
              value={form.discountType}
              onChange={(e) => setForm({ ...form, discountType: e.target.value })}
              className="input-field"
            >
              <option value="percentage">Percentage (%)</option>
              <option value="fixed">Fixed Amount (₹)</option>
            </select>
          </div>
          <div>
            <label className="label">Start Date</label>
            <input
              type="date"
              required
              value={form.startDate}
              onChange={(e) => setForm({ ...form, startDate: e.target.value })}
              className="input-field"
            />
          </div>
          <div>
            <label className="label">Expiry Date</label>
            <input
              type="date"
              required
              value={form.expiryDate}
              onChange={(e) => setForm({ ...form, expiryDate: e.target.value })}
              className="input-field"
            />
          </div>
        </div>

        {/* Solo / Couple / Family Category Discounts */}
        <div className="p-4 rounded-2xl bg-sand-50 border border-ink/5">
          <p className="text-xs font-bold uppercase tracking-wider text-ink/60 mb-3 flex items-center gap-1.5">
            <FiUsers size={13} /> Booking Category Discounts (
            {form.discountType === "fixed" ? "₹ OFF" : "% OFF"})
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div>
              <label className="label text-xs">Base / Default</label>
              <input
                type="number"
                min={1}
                required
                value={form.discountValue}
                onChange={(e) => setForm({ ...form, discountValue: e.target.value })}
                className="input-field !py-2"
              />
            </div>
            <div>
              <label className="label text-xs">Solo Traveller</label>
              <input
                type="number"
                min={0}
                value={form.solo}
                onChange={(e) => setForm({ ...form, solo: e.target.value })}
                className="input-field !py-2"
              />
            </div>
            <div>
              <label className="label text-xs">Couple Booking</label>
              <input
                type="number"
                min={0}
                value={form.couple}
                onChange={(e) => setForm({ ...form, couple: e.target.value })}
                className="input-field !py-2"
              />
            </div>
            <div>
              <label className="label text-xs">Family Booking</label>
              <input
                type="number"
                min={0}
                value={form.family}
                onChange={(e) => setForm({ ...form, family: e.target.value })}
                className="input-field !py-2"
              />
            </div>
          </div>
        </div>

        {/* Destination Selection */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="label !mb-0">Applicable Destinations</label>
            <label className="inline-flex items-center gap-2 text-xs font-semibold text-ink/75 cursor-pointer">
              <input
                type="checkbox"
                checked={form.applyToAllDestinations}
                onChange={(e) =>
                  setForm({ ...form, applyToAllDestinations: e.target.checked })
                }
                className="accent-coral-500"
              />
              Apply to All Destinations
            </label>
          </div>

          {!form.applyToAllDestinations && (
            <div className="flex flex-wrap gap-2 p-3 rounded-xl border border-ink/10 bg-white max-h-36 overflow-y-auto">
              {destinations.map((d) => {
                const selected = form.destinations.includes(d._id);
                return (
                  <button
                    key={d._id}
                    type="button"
                    onClick={() => toggleDestination(d._id)}
                    className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
                      selected
                        ? "bg-coral-500 text-white"
                        : "bg-sand-100 text-ink/70 hover:bg-sand-200"
                    }`}
                  >
                    {selected ? "✓ " : "+ "}
                    {d.name}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <button type="submit" disabled={saving} className="btn-primary">
          <FiTag size={15} /> {saving ? "Saving Offer..." : "Publish Offer"}
        </button>
      </form>

      {/* Section 3: Existing Offers List */}
      <div className="space-y-3">
        <h3 className="font-display font-bold text-lg text-ink">
          Managed Offers ({offers.length})
        </h3>
        {offers.length === 0 ? (
          <div className="card p-6 text-center text-xs text-ink/50">
            No custom database offers created yet. Use the form above to add destination &amp; category offers.
          </div>
        ) : (
          offers.map((o) => {
            const expired = new Date(o.expiryDate) < new Date();
            return (
              <div
                key={o._id}
                className="card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="font-bold text-sm text-ink">{o.title}</span>
                    <span className="badge bg-coral-50 text-coral-700 text-[11px] font-bold">
                      {o.promoCode}
                    </span>
                    <span
                      className={`badge text-[10px] font-bold ${
                        expired
                          ? "bg-ink/10 text-ink/50"
                          : o.isActive
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-amber-50 text-amber-700"
                      }`}
                    >
                      {expired ? "Expired" : o.isActive ? "Active" : "Paused"}
                    </span>
                  </div>
                  <p className="text-xs text-ink/55">{o.description}</p>
                  <p className="text-[11px] text-ink/45 mt-1 flex items-center gap-2">
                    <FiCalendar size={11} />
                    {new Date(o.startDate).toLocaleDateString("en-IN")} →{" "}
                    {new Date(o.expiryDate).toLocaleDateString("en-IN")} • Solo:{" "}
                    {o.categoryDiscounts?.solo}%, Couple: {o.categoryDiscounts?.couple}%, Family:{" "}
                    {o.categoryDiscounts?.family}%
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleToggleActive(o)}
                    className="btn-outline !py-1.5 !px-3 text-xs"
                  >
                    {o.isActive ? "Pause" : "Activate"}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteOffer(o._id)}
                    className="p-2 text-ink/40 hover:text-red-600"
                    aria-label="Delete offer"
                  >
                    <FiTrash2 size={15} />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default ManageOffers;
