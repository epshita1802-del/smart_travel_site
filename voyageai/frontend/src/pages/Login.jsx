import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import toast from "react-hot-toast";
import { FiMail, FiLock, FiLoader, FiUser, FiKey } from "react-icons/fi";
import { useAuth } from "../context/AuthContext";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { getErrorMessage } from "../services/api";
import AmbientTravelDecor from "../components/AmbientTravelDecor";

const Login = () => {
  useDocumentTitle("Log In");
  const { loginUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await loginUser(form);
      toast.success("Welcome back to VoyageAI!");
      navigate(location.state?.from?.pathname || "/dashboard");
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center px-4 py-12 relative">
      <AmbientTravelDecor />

      <div className="card w-full max-w-md p-8 relative z-10">
        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-xl bg-sunset-gradient flex items-center justify-center text-white font-display font-bold text-xl mx-auto mb-3">
            V
          </div>
          <h1 className="text-2xl font-display font-bold text-ink">Welcome back</h1>
          <p className="text-ink/50 text-sm mt-1">Log in to manage your Indian bookings and AI trips.</p>
        </div>

        {/* 1-Click Recruiter Demo Fill */}
        <div className="mb-6 p-3.5 rounded-2xl bg-sand-50 border border-ink/5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-ink/45 text-center mb-2.5">
            Recruiter Quick Demo (1-Click Fill)
          </p>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              disabled={loading}
              onClick={() => {
                setForm({ email: "demo@voyageai.com", password: "User@12345" });
                setError("");
                toast.success("Demo Traveler credentials filled!");
              }}
              className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-white border border-ink/10 hover:border-coral-500 text-xs font-semibold text-ink transition-colors"
            >
              <FiUser className="text-coral-500" /> Demo Traveler
            </button>
            <button
              type="button"
              disabled={loading}
              onClick={() => {
                setForm({ email: "admin@voyageai.com", password: "easypassword" });
                setError("");
                toast.success("Demo Admin credentials filled!");
              }}
              className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-white border border-ink/10 hover:border-ocean-700 text-xs font-semibold text-ink transition-colors"
            >
              <FiKey className="text-ocean-700" /> Demo Admin
            </button>
          </div>
        </div>

        {error && <p className="text-sm text-coral-600 bg-coral-50 rounded-xl px-4 py-3 mb-5">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label"><FiMail className="inline mr-1" /> Email address</label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="input-field"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label className="label"><FiLock className="inline mr-1" /> Password</label>
            <input
              type="password"
              required
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="input-field"
              placeholder="••••••••"
            />
          </div>
          <button type="submit" disabled={loading} className="btn-primary w-full">
            {loading ? <FiLoader className="animate-spin" /> : "Log In"}
          </button>
        </form>

        <p className="text-center text-sm text-ink/50 mt-6">
          Don't have an account? <Link to="/register" className="text-coral-600 font-semibold">Sign up</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
