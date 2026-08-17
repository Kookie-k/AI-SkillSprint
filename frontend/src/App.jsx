import { Routes, Route, useNavigate } from "react-router-dom";
import { ArrowRight, Bot, FileText, MessageCircle, Mic, ShieldCheck, Sparkles, Target } from "lucide-react";
import Login from "./pages/login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Resume from "./pages/Resume";
import Interview from "./pages/Interview";
import Chat from "./pages/Chat";
import Roadmap from "./pages/Roadmap";

function Home() {
  const navigate = useNavigate();

  const features = [
    { icon: FileText, label: "ATS resume analysis" },
    { icon: Mic, label: "AI mock interview" },
    { icon: MessageCircle, label: "Career assistant chat" },
  ];

  return (
    <main className="min-h-screen overflow-hidden bg-[linear-gradient(135deg,#fff7fb_0%,#f5f3ff_42%,#eef2ff_100%)] text-slate-900">
      <section className="mx-auto flex min-h-screen max-w-7xl items-center px-6 py-10">
        <div className="grid w-full items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/75 px-4 py-2 text-sm font-semibold text-purple-700 shadow-sm backdrop-blur">
              <Sparkles size={16} />
              AI-powered career preparation
            </div>

            <h1 className="mt-7 max-w-3xl text-5xl font-black leading-tight text-slate-950 md:text-7xl">
              AI SkillSprint
            </h1>

            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
              Analyze resumes, practice interviews, build role roadmaps, and get career guidance from one polished full-stack AI platform.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                onClick={() => navigate("/login")}
                className="inline-flex items-center gap-2 rounded-2xl bg-slate-950 px-6 py-4 font-bold text-white shadow-xl shadow-purple-200 transition hover:-translate-y-0.5 hover:bg-purple-700"
              >
                Get Started
                <ArrowRight size={18} />
              </button>
              <button
                onClick={() => navigate("/dashboard")}
                className="rounded-2xl border border-purple-200 bg-white/75 px-6 py-4 font-bold text-purple-700 shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:bg-white"
              >
                View Demo
              </button>
            </div>

            <div className="mt-10 grid gap-3 sm:grid-cols-3">
              {features.map((feature) => (
                <div key={feature.label} className="rounded-2xl border border-white/80 bg-white/70 p-4 shadow-sm backdrop-blur">
                  <feature.icon className="text-purple-600" size={22} />
                  <p className="mt-3 text-sm font-semibold text-slate-700">{feature.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[32px] border border-white/80 bg-white/75 p-6 shadow-2xl shadow-purple-100 backdrop-blur-xl">
            <div className="rounded-[26px] bg-slate-950 p-6 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-purple-200">Live platform preview</p>
                  <h2 className="mt-1 text-2xl font-bold">Career cockpit</h2>
                </div>
                <Bot className="text-pink-300" size={34} />
              </div>

              <div className="mt-8 grid gap-4">
                <div className="rounded-2xl bg-white/10 p-5">
                  <ShieldCheck className="text-emerald-300" />
                  <p className="mt-3 text-sm text-slate-300">Resume scan</p>
                  <p className="text-3xl font-black">88/100</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-white/10 p-5">
                    <Target className="text-pink-300" />
                    <p className="mt-3 text-sm text-slate-300">Mock interview</p>
                    <p className="font-bold">Ready</p>
                  </div>
                  <div className="rounded-2xl bg-white/10 p-5">
                    <MessageCircle className="text-indigo-300" />
                    <p className="mt-3 text-sm text-slate-300">AI mentor</p>
                    <p className="font-bold">Online</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/resume" element={<Resume />} />
      <Route path="/interview" element={<Interview />} />
      <Route path="/chat" element={<Chat />} />
      <Route path="/roadmap" element={<Roadmap />} />
    </Routes>
  );
}

export default App;
