import { ArrowRight } from "lucide-react";

function DashboardCard({ title, description, icon: Icon, accent = "from-purple-500 to-indigo-500", onClick }) {
  return (
    <button
      onClick={onClick}
      className="group w-full rounded-3xl border border-white/80 bg-white/85 p-6 text-left shadow-lg shadow-slate-200/70 backdrop-blur transition duration-300 hover:-translate-y-1 hover:shadow-2xl"
    >
      <div className="flex items-start justify-between gap-4">
        <div className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${accent} text-white shadow-lg`}>
          {Icon && <Icon size={24} />}
        </div>
        <ArrowRight className="text-slate-300 transition group-hover:translate-x-1 group-hover:text-purple-600" size={20} />
      </div>

      <h2 className="mt-6 text-xl font-black text-slate-900">{title}</h2>
      <p className="mt-2 min-h-12 text-sm leading-6 text-slate-500">{description}</p>

      <span className="mt-6 inline-flex rounded-full bg-slate-100 px-4 py-2 text-sm font-bold text-slate-700 transition group-hover:bg-purple-50 group-hover:text-purple-700">
        Open feature
      </span>
    </button>
  );
}

export default DashboardCard;
