import { Bot, FileText, Home, Map, MessageCircle, Mic } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const items = [
    { label: "Dashboard", icon: Home, path: "/dashboard" },
    { label: "AI Assistant", icon: MessageCircle, path: "/chat" },
    { label: "Resume Analyzer", icon: FileText, path: "/resume" },
    { label: "Mock Interview", icon: Mic, path: "/interview" },
    { label: "Roadmap", icon: Map, path: "/roadmap" },
  ];

  return (
    <aside className="sticky top-0 hidden h-screen w-72 shrink-0 flex-col bg-slate-950 px-5 py-6 text-white lg:flex">
      <button onClick={() => navigate("/")} className="flex items-center gap-3 rounded-3xl bg-white/10 p-4 text-left transition hover:bg-white/15">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-500 to-purple-600">
          <Bot size={24} />
        </div>
        <div>
          <p className="text-lg font-black leading-none">AI SkillSprint</p>
          <p className="mt-1 text-xs text-slate-400">Career companion</p>
        </div>
      </button>

      <nav className="mt-8 space-y-2">
        {items.map((item) => {
          const isActive = location.pathname === item.path;

          return (
            <button
              key={item.label}
              onClick={() => navigate(item.path)}
              className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-bold transition ${
                isActive
                  ? "bg-white text-slate-950 shadow-lg"
                  : "text-slate-300 hover:bg-white/10 hover:text-white"
              }`}
            >
              <item.icon size={19} />
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="mt-auto rounded-3xl border border-white/10 bg-white/5 p-5">
        <p className="text-sm font-bold">Presentation mode</p>
        <p className="mt-2 text-xs leading-5 text-slate-400">
          Resume analysis, mock interview, roadmap, and AI chat stay usable even if Gemini is busy.
        </p>
      </div>
    </aside>
  );
}

export default Sidebar;
