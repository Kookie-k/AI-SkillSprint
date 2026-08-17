import { Bell, Search, UserCircle } from "lucide-react";

function Navbar() {
  return (
    <header className="flex flex-col gap-4 rounded-3xl border border-white/80 bg-white/80 p-4 shadow-lg shadow-slate-200/60 backdrop-blur md:flex-row md:items-center md:justify-between">
      <div className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50 px-4 py-3 md:w-[420px]">
        <Search size={20} className="text-slate-400" />
        <input
          type="text"
          placeholder="Search features, skills, interviews..."
          className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
        />
      </div>

      <div className="flex items-center justify-between gap-4 md:justify-end">
        <button className="rounded-2xl border border-slate-100 bg-white p-3 text-slate-500 shadow-sm transition hover:text-purple-600">
          <Bell size={20} />
        </button>

        <div className="flex items-center gap-3 rounded-2xl bg-slate-950 px-4 py-3 text-white">
          <UserCircle size={32} className="text-pink-300" />
          <div>
            <p className="text-sm font-bold leading-none">Kokab</p>
            <p className="mt-1 text-xs text-slate-400">Student</p>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
