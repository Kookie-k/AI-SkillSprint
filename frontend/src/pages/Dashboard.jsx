import { useNavigate } from "react-router-dom";
import { Bot, ClipboardCheck, FileText, MessageCircle, Mic, Route, Sparkles, TrendingUp } from "lucide-react";
import Sidebar from "../components/Sidebar";
import DashboardCard from "../components/DashboardCard";
import Navbar from "../components/Navbar";

function Dashboard() {
  const navigate = useNavigate();

  const cards = [
    {
      title: "Resume Analyzer",
      description: "Upload a PDF resume and generate an ATS-style improvement report.",
      icon: FileText,
      accent: "from-pink-500 to-purple-600",
      onClick: () => navigate("/resume"),
    },
    {
      title: "AI Assistant",
      description: "Ask career, coding, resume, and interview questions instantly.",
      icon: MessageCircle,
      accent: "from-indigo-500 to-sky-500",
      onClick: () => navigate("/chat"),
    },
    {
      title: "Mock Interview",
      description: "Generate interview questions and get feedback on your answers.",
      icon: Mic,
      accent: "from-emerald-500 to-teal-500",
      onClick: () => navigate("/interview"),
    },
    {
      title: "Skill Roadmap",
      description: "Build a focused learning roadmap for your target role.",
      icon: Route,
      accent: "from-amber-500 to-orange-500",
      onClick: () => navigate("/roadmap"),
    },
  ];

  return (
    <main className="min-h-screen bg-[linear-gradient(135deg,#f8fafc_0%,#f5f3ff_52%,#fff1f2_100%)] text-slate-900 lg:flex">
      <Sidebar />

      <section className="flex-1 p-5 md:p-8 lg:p-10">
        <Navbar />

        <div className="mt-8 overflow-hidden rounded-[32px] bg-slate-950 shadow-2xl shadow-purple-100">
          <div className="p-8 text-white md:p-10">
            <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-bold text-purple-100">
                  <Sparkles size={16} />
                  AI career cockpit
                </div>
                <h1 className="mt-5 text-4xl font-black leading-tight md:text-5xl">
                  Welcome back, Kokab
                </h1>
                <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-300">
                  Run a resume scan, practice interviews, build a roadmap, and ask the AI assistant for career guidance before your presentation.
                </p>
                <button
                  onClick={() => navigate("/resume")}
                  className="mt-7 rounded-2xl bg-white px-6 py-4 font-black text-purple-700 shadow-xl transition hover:-translate-y-0.5 hover:bg-purple-50"
                >
                  Analyze Resume
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-3xl bg-white/10 p-5 backdrop-blur">
                  <TrendingUp className="text-emerald-300" />
                  <p className="mt-4 text-3xl font-black">4</p>
                  <p className="text-sm text-slate-300">Demo modules</p>
                </div>
                <div className="rounded-3xl bg-white/10 p-5 backdrop-blur">
                  <ClipboardCheck className="text-pink-300" />
                  <p className="mt-4 text-3xl font-black">Safe</p>
                  <p className="text-sm text-slate-300">Fallback mode</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {cards.map((card) => (
            <DashboardCard key={card.title} {...card} />
          ))}
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-[1fr_0.8fr]">
          <div className="rounded-3xl border border-white/80 bg-white/85 p-6 shadow-lg shadow-slate-200/60 backdrop-blur">
            <div className="flex items-center gap-3">
              <Bot className="text-purple-600" />
              <h2 className="text-xl font-black">Suggested demo flow</h2>
            </div>
            <div className="mt-5 grid gap-3 text-sm text-slate-600">
              <p><span className="font-bold text-slate-900">1.</span> Login and open the dashboard.</p>
              <p><span className="font-bold text-slate-900">2.</span> Upload a resume PDF and show the ATS report.</p>
              <p><span className="font-bold text-slate-900">3.</span> Generate an interview question and evaluate an answer.</p>
              <p><span className="font-bold text-slate-900">4.</span> Generate a roadmap and ask the AI assistant for advice.</p>
            </div>
          </div>

          <div className="rounded-3xl border border-purple-100 bg-white/85 p-6 shadow-lg shadow-slate-200/60 backdrop-blur">
            <h2 className="text-xl font-black">Status</h2>
            <div className="mt-5 space-y-3 text-sm">
              <div className="flex justify-between rounded-2xl bg-emerald-50 px-4 py-3 text-emerald-700"><span>Resume Analyzer</span><span>Ready</span></div>
              <div className="flex justify-between rounded-2xl bg-purple-50 px-4 py-3 text-purple-700"><span>Mock Interview</span><span>Ready</span></div>
              <div className="flex justify-between rounded-2xl bg-indigo-50 px-4 py-3 text-indigo-700"><span>AI Assistant</span><span>Ready</span></div>
              <div className="flex justify-between rounded-2xl bg-amber-50 px-4 py-3 text-amber-700"><span>Roadmap</span><span>Ready</span></div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Dashboard;
