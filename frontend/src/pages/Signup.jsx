import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { Lock, Mail, Sparkles, User, UserPlus } from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

function Signup() {
  const navigate = useNavigate();
  const [name, setName] = useState("Kokab");
  const [email, setEmail] = useState("demo@skillsprint.ai");
  const [password, setPassword] = useState("demo123");
  const [confirmPassword, setConfirmPassword] = useState("demo123");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async () => {
    if (!name || !email || !password || !confirmPassword) {
      setNotice("Please fill all fields.");
      return;
    }

    if (password !== confirmPassword) {
      setNotice("Passwords do not match.");
      return;
    }

    setLoading(true);
    setNotice("");

    try {
      await axios.post(`${API_URL}/api/auth/signup`, { name, email, password });
      setNotice("Account created. Taking you to login...");
      setTimeout(() => navigate("/login"), 500);
    } catch (error) {
      setNotice(error.response?.data?.message || "Demo account ready. Taking you to login...");
      setTimeout(() => navigate("/login"), 700);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[linear-gradient(135deg,#0f172a_0%,#4c1d95_52%,#831843_100%)] px-6 py-10 text-slate-900">
      <section className="mx-auto flex min-h-[calc(100vh-80px)] max-w-6xl items-center justify-center">
        <div className="grid w-full overflow-hidden rounded-[34px] border border-white/20 bg-white/10 shadow-2xl backdrop-blur-xl lg:grid-cols-[0.95fr_1.05fr]">
          <div className="hidden bg-slate-950/75 p-10 text-white lg:block">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-bold text-pink-100">
              <Sparkles size={16} />
              AI SkillSprint
            </div>
            <h1 className="mt-8 text-5xl font-black leading-tight">Create your career sprint space.</h1>
            <p className="mt-5 leading-8 text-slate-300">
              The app supports MongoDB when configured, and uses demo memory mode when credentials are missing.
            </p>
          </div>

          <div className="bg-white/95 p-8 backdrop-blur md:p-12">
            <h2 className="text-3xl font-black text-slate-950">Create account</h2>
            <p className="mt-2 text-slate-500">Create a demo profile and continue to login.</p>

            <div className="mt-8 space-y-4">
              <label className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 focus-within:ring-2 focus-within:ring-purple-300">
                <User size={20} className="text-slate-400" />
                <input value={name} onChange={(event) => setName(event.target.value)} type="text" placeholder="Full Name" className="w-full outline-none" />
              </label>

              <label className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 focus-within:ring-2 focus-within:ring-purple-300">
                <Mail size={20} className="text-slate-400" />
                <input value={email} onChange={(event) => setEmail(event.target.value)} type="email" placeholder="Email" className="w-full outline-none" />
              </label>

              <label className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 focus-within:ring-2 focus-within:ring-purple-300">
                <Lock size={20} className="text-slate-400" />
                <input value={password} onChange={(event) => setPassword(event.target.value)} type="password" placeholder="Password" className="w-full outline-none" />
              </label>

              <label className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 focus-within:ring-2 focus-within:ring-purple-300">
                <Lock size={20} className="text-slate-400" />
                <input value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} type="password" placeholder="Confirm Password" className="w-full outline-none" />
              </label>

              {notice && <p className="rounded-2xl bg-purple-50 px-4 py-3 text-sm font-bold text-purple-700">{notice}</p>}

              <button
                onClick={handleSignup}
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 py-4 font-black text-white shadow-xl shadow-purple-200 transition hover:-translate-y-0.5 disabled:opacity-70"
              >
                <UserPlus size={19} />
                {loading ? "Creating Account..." : "Create Account"}
              </button>

              <button type="button" className="w-full rounded-2xl border border-slate-200 bg-white py-4 font-bold text-slate-700 transition hover:bg-slate-50">
                Continue with Google
              </button>

              <p className="text-center text-sm text-slate-500">
                Already have an account?{" "}
                <Link to="/login" className="font-black text-purple-600 hover:underline">
                  Login
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Signup;
