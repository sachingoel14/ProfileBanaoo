import { useEffect, useState } from "react";
import { checkBackendHealth } from "../services/api";
import { Activity, RefreshCw } from "lucide-react";

export default function BackendStatus() {
  const [status, setStatus] = useState("checking");

  const checkStatus = async () => {
    setStatus("checking");

    try {
      await checkBackendHealth();
      setStatus("online");
    } catch {
      setStatus("offline");
    }
  };

  useEffect(() => {
    checkStatus();

    const interval = setInterval(async () => {
      try {
        await checkBackendHealth();
        setStatus("online");
      } catch {
        setStatus("offline");
      }
    }, 15000);

    return () => clearInterval(interval);
  }, []);

  const config = {
    checking: {
      label: "Checking backend",
      dot: "bg-amber-400",
      style: "text-amber-600",
    },
    online: {
      label: "Backend connected",
      dot: "bg-green-500",
      style: "text-green-700",
    },
    offline: {
      label: "Backend offline",
      dot: "bg-red-500",
      style: "text-red-600",
    },
  };

  const current = config[status];

  return (
    <div
      className={`flex items-center gap-2 rounded-full border border-gray-200 bg-white px-3 py-1.5 ${current.style}`}
    >
      <span className={`h-2 w-2 rounded-full ${current.dot}`} />

      <Activity size={14} />

      <span className="text-xs font-medium">{current.label}</span>

      {status === "offline" && (
        <button
          onClick={checkStatus}
          className="ml-1"
          title="Retry connection"
        >
          <RefreshCw size={13} />
        </button>)
      }
    </div>
  );
}