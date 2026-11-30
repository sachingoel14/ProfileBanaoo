import { ArrowLeft, Home, Menu } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function PortfolioNavbar({ name = "Portfolio", dark = true }) {
  const navigate = useNavigate();

  const textColor = dark ? "text-white" : "text-gray-900";
  const mutedColor = dark ? "text-white/60" : "text-gray-500";
  const borderColor = dark ? "border-white/10" : "border-gray-200";

  return (
    <nav className={`w-full border-b ${borderColor}`}>
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <button
          onClick={() => navigate("/")}
          className={`flex items-center gap-2 ${textColor} font-semibold`}
        >
          <ArrowLeft size={17} />
          <span className="hidden sm:inline">ProfileAI</span>
        </button>

        <span className={`font-semibold ${textColor} truncate px-3`}>
          {name}
        </span>

        <button
          onClick={() => navigate(-1)}
          className={`${mutedColor} hover:${textColor} transition flex items-center gap-2`}
          aria-label="Go back"
        >
          <Home size={18} />
          <span className="hidden sm:inline text-sm">Back</span>
        </button>
      </div>
    </nav>
  );
}