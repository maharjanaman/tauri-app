import type { DeviceStatus } from "../types/device";

interface StatusDotProps {
  status: DeviceStatus;
  showLabel?: boolean;
}

export function StatusDot({ status, showLabel = false }: StatusDotProps) {
  const online = status === "online";

  return (
    <span className="inline-flex items-center gap-1.5">
      <span
        className={`h-2 w-2 rounded-full ${
          online ? "bg-emerald-500 shadow-[0_0_6px_rgba(16,185,129,0.45)]" : "bg-slate-300"
        }`}
        aria-hidden
      />
      
      {showLabel && (
        <span
          className={`text-xs font-medium capitalize ${
            online ? "text-emerald-600" : "text-slate-500"
          }`}
        >
          {status}
        </span>
      )}
    </span>
  );
}
