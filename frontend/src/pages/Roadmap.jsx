import { useState } from "react";
import axios from "axios";
import ReactMarkdown from "react-markdown";
import { BookOpen, Loader2, Route, Sparkles, Target } from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

function Roadmap() {
  const [role, setRole] = useState("Frontend Developer");
  const [level, setLevel] = useState("Beginner");
  const [roadmap, setRoadmap] = useState("");
  const [loading, setLoading] = useState(false);

  const generateRoadmap = async () => {
    setLoading(true);
    setRoadmap("");

    try {
      const response = await axios.post(`${API_URL}/api/roadmap`, { role, level });
      setRoadmap(response.data.roadmap);
    } catch {
      setRoadmap(`# ${role} Roadmap\n\n## Week 1\n- Revise the basics and build one small project.\n\n## Week 2\n- Learn the key tools for ${role}.\n\n## Week 3\n- Build a portfolio-ready project.\n\n## Week 4\n- Practice interview questions and polish your resume.`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[linear-gradient(135deg,#fff7fb_0%,#f5f3ff_48%,#eef2ff_100%)] px-5 py-8 text-slate-900 md:px-8 md:py-12">
      <section className="mx-auto max-w-6xl rounded-[34px] border border-white/80 bg-white/80 p-6 shadow-2xl shadow-purple-100 backdrop-blur md:p-10">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-purple-50 px-4 py-2 text-sm font-black text-purple-700">
              <Sparkles size={16} />
              Personalized learning plan
            </div>
            <h1 className="mt-5 text-4xl font-black tracking-tight md:text-5xl">Skill Roadmap</h1>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              Generate a focused 4-week preparation plan for your target role and current level.
            </p>

            <div className="mt-8 space-y-4 rounded-3xl border border-slate-100 bg-white p-5 shadow-sm">
              <label className="block">
                <span className="flex items-center gap-2 text-sm font-black text-slate-700"><Target size={17} /> Target Role</span>
                <select value={role} onChange={(event) => setRole(event.target.value)} className="mt-2 w-full rounded-2xl border border-slate-200 bg-white p-4 outline-none focus:ring-2 focus:ring-purple-300">
                  <option>Frontend Developer</option>
                  <option>Backend Developer</option>
                  <option>Full Stack Developer</option>
                  <option>React Developer</option>
                  <option>Data Analyst</option>
                  <option>AI/ML Intern</option>
                </select>
              </label>

              <label className="block">
                <span className="flex items-center gap-2 text-sm font-black text-slate-700"><BookOpen size={17} /> Current Level</span>
                <select value={level} onChange={(event) => setLevel(event.target.value)} className="mt-2 w-full rounded-2xl border border-slate-200 bg-white p-4 outline-none focus:ring-2 focus:ring-purple-300">
                  <option>Beginner</option>
                  <option>Intermediate</option>
                  <option>Advanced</option>
                </select>
              </label>

              <button onClick={generateRoadmap} disabled={loading} className="flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-950 py-4 font-black text-white shadow-lg transition hover:bg-purple-700 disabled:opacity-70">
                {loading ? <Loader2 className="animate-spin" size={19} /> : <Route size={19} />}
                {loading ? "Building roadmap..." : "Generate Roadmap"}
              </button>
            </div>
          </div>

          <div className="min-h-[560px] rounded-[30px] border border-slate-100 bg-slate-50 p-6 shadow-inner">
            {roadmap ? (
              <div className="prose max-w-none prose-headings:text-slate-950 prose-li:my-1">
                <ReactMarkdown>{roadmap}</ReactMarkdown>
              </div>
            ) : (
              <div className="flex min-h-[500px] flex-col items-center justify-center text-center">
                <Route className="text-purple-500" size={48} />
                <h2 className="mt-5 text-2xl font-black">Your roadmap will appear here</h2>
                <p className="mt-3 max-w-md text-sm leading-6 text-slate-500">
                  Pick a role and level, then generate a clear plan you can explain in your presentation.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

export default Roadmap;

