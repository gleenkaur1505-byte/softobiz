import { useState } from "react";
import { ArrowLeft, Lock } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const AdminLoginPage = () => {
  const [email, setEmail] = useState("admin@softobiz.com");
  const [password, setPassword] = useState("Admin@123");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password.trim()) {
      setError("Please enter both email and password.");
      return;
    }

    try {
      setSubmitting(true);
      await login(email, password);
      navigate("/admin");
    } catch (err) {
      if (!err.response) {
        setError("Cannot reach the backend server. Please make sure it is running.");
      } else {
        setError(err.response?.data?.message || "Invalid email or password.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#080808] text-white flex flex-col justify-center px-6 py-12">
      <div className="max-w-md w-full mx-auto">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-white/60 hover:text-[#00FEA8] mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to public site</span>
        </Link>

        <div className="bg-[#0F0F0F] border border-white/15 p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-10 w-10 bg-[#AA00FF]/20 border border-[#AA00FF]/50 flex items-center justify-center text-[#BE7BFF]">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">Softobiz CMS Login</h1>
              <p className="text-xs text-white/60">
                Sign in to manage all homepage content
              </p>
            </div>
          </div>

          {error && (
            <div className="mb-4 bg-red-500/10 border border-red-500/40 text-red-300 px-4 py-3 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-2">
                Admin Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#080808] border border-white/15 px-4 py-3 text-sm text-white focus:outline-none focus:border-[#AA00FF]"
                placeholder="admin@softobiz.com"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#080808] border border-white/15 px-4 py-3 text-sm text-white focus:outline-none focus:border-[#AA00FF]"
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="hp-btn hp-btn--primary w-full mt-2 disabled:opacity-50"
            >
              {submitting ? "Signing in..." : "Sign In to CMS"}
            </button>
          </form>

          <div className="mt-6 pt-4 border-t border-white/10 text-xs text-white/55">
            <p>Default seeded admin credentials:</p>
            <p className="font-mono text-white/80 mt-1">
              admin@softobiz.com / Admin@123
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLoginPage;
