
import { motion } from "framer-motion";
import {
  Sparkles,
  LayoutDashboard,
  Globe,
  FileText,
  Bot,
  Settings,
  ChevronLeft,
} from "lucide-react";

const navigation = [
  { label: "Dashboard", icon: LayoutDashboard, active: true },
  { label: "My Portfolio", icon: Globe },
  { label: "My Resume", icon: FileText },
  { label: "AI Assistant", icon: Bot, comingSoon: true },
];

export default function Sidebar() {
  return (
    <aside className="hidden md:flex w-[250px] shrink-0 flex-col border-r border-gray-200/80 bg-white px-5 py-6">
      <div className="flex items-center gap-3 px-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-indigo-500 text-white shadow-lg shadow-violet-200">
          <Sparkles size={20} />
        </div>

        <div>
          <h1 className="text-lg font-bold tracking-tight">ProfileAI</h1>
          <p className="text-xs text-gray-400">Your AI career space</p>
        </div>
      </div>

      <div className="mt-10">
        <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-gray-400">
          Workspace
        </p>

        <nav className="space-y-1">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.label}
                disabled={item.comingSoon}
                className={`group flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm transition-all ${
                  item.active
                    ? "bg-violet-50 font-semibold text-violet-700"
                    : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
                } ${item.comingSoon ? "cursor-not-allowed opacity-50" : ""}`}
              >
                <Icon size={18} />

                <span>{item.label}</span>

                {item.comingSoon && (
                  <span className="ml-auto text-[10px]">Soon</span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="mt-auto">
        <button className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-gray-500 hover:bg-gray-50">
          <Settings size={18} />
          Settings
        </button>

        <div className="mt-5 rounded-2xl bg-gradient-to-br from-violet-50 to-indigo-50 p-4">
          <div className="mb-2 flex items-center gap-2 text-violet-700">
            <Sparkles size={16} />
            <span className="text-xs font-semibold">Your career, upgraded</span>
          </div>

          <p className="text-xs leading-5 text-gray-500">
            Turn your experience into an online presence that stands out.
          </p>
        </div>
      </div>
    </aside>
  );
}
