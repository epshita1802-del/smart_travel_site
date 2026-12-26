import { useState } from "react";
import toast from "react-hot-toast";
import { FiCamera, FiCheck } from "react-icons/fi";
import { useAuth } from "../../context/AuthContext";
import * as authService from "../../services/authService";
import { getErrorMessage } from "../../services/api";
import AmbientTravelDecor from "../../components/AmbientTravelDecor";

const Profile = () => {
  const { user, updateUserData } = useAuth();
  const [form, setForm] = useState({ name: user?.name || "", email: user?.email || "", phone: user?.phone || "", password: "" });
  const [avatarFile, setAvatarFile] = useState(null);
  const [preview, setPreview] = useState(user?.avatar || "");
  const [submitting, setSubmitting] = useState(false);

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setAvatarFile(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const formData = new FormData();
      Object.entries(form).forEach(([key, value]) => {
        if (value) formData.append(key, value);
      });
      if (avatarFile) formData.append("avatar", avatarFile);

      const updated = await authService.updateProfile(formData);
      updateUserData(updated);
      toast.success("Profile updated successfully");
      setForm({ ...form, password: "" });
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative max-w-2xl">
      <AmbientTravelDecor />

      <div className="card overflow-hidden relative z-10">
        {/* Decorative Ocean Cover Header */}
        <div className="h-28 bg-ocean-gradient relative">
          <span className="absolute top-4 right-4 badge bg-white/20 text-white backdrop-blur-sm capitalize text-xs font-semibold">
            {user?.role || "Traveler"} Account
          </span>
        </div>

        <div className="px-6 sm:px-8 pb-8">
          {/* Overlapping Avatar */}
          <div className="flex flex-wrap items-end justify-between gap-4 -mt-10 mb-6">
            <div className="flex items-end gap-4">
              <div className="relative">
                <div className="w-20 h-20 rounded-2xl bg-ink text-white border-4 border-white shadow-md flex items-center justify-center font-display font-bold text-2xl overflow-hidden">
                  {preview ? <img src={preview} alt="" className="w-full h-full object-cover" /> : user?.name?.charAt(0).toUpperCase()}
                </div>
                <label className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-coral-500 text-white flex items-center justify-center cursor-pointer shadow hover:bg-coral-600 transition-colors">
                  <FiCamera size={13} />
                  <input type="file" accept="image/*" onChange={handleAvatarChange} className="hidden" />
                </label>
              </div>
              <div className="pb-1">
                <h1 className="text-xl font-display font-bold text-ink">{user?.name}</h1>
                <p className="text-xs text-ink/50">{user?.email}</p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="label">Full name</label>
                <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input-field" required />
              </div>
              <div>
                <label className="label">Email address</label>
                <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="input-field" required />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="label">Phone number</label>
                <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="input-field" placeholder="+91 98765 43210" />
              </div>
              <div>
                <label className="label">New password (optional)</label>
                <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="input-field" placeholder="Leave blank to keep current" />
              </div>
            </div>

            <div className="pt-2 flex items-center justify-between">
              <button type="submit" disabled={submitting} className="btn-primary">
                <FiCheck size={15} /> {submitting ? "Saving..." : "Save Profile Changes"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;
