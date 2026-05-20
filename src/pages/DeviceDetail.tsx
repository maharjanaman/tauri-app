import { StatBadge } from "../components/StatBadge";
import { StatusDot } from "../components/StatusDot";
import type { IoTDevice } from "../types/device";

interface DeviceDetailProps {
  device: IoTDevice;
  onBack: () => void;
}

function batteryAccent(battery: number): "default" | "success" | "warning" | "danger" {
  if (battery < 20) {
    return "danger";
  }
  if (battery < 50) {
    return "warning";
  }
  return "success";
}

export function DeviceDetail({ device, onBack }: DeviceDetailProps) {
  const online = device.status === "online";

  return (
    <div className="flex min-h-full flex-col bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white px-4 pb-4 pt-[max(1rem,env(safe-area-inset-top))]">
        <button
          type="button"
          onClick={onBack}
          className="mb-3 inline-flex items-center gap-1 text-sm font-medium text-cyan-600 active:opacity-70"
        >
          <span aria-hidden>←</span> Back
        </button>

        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">{device.name}</h1>

            <p className="mt-1 text-sm text-slate-500">{device.location}</p>
          </div>

          <StatusDot status={device.status} showLabel />
        </div>

        <p className="mt-3 text-xs text-slate-500">
          Last seen · {device.lastSeen}
        </p>
      </header>

      <section className="flex-1 space-y-4 px-4 py-6 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
        <div
          className={`rounded-2xl px-4 py-5 ring-1 ${
            online
              ? "bg-emerald-50 ring-emerald-200"
              : "bg-white ring-slate-200"
          }`}
        >
          <p className="text-sm text-slate-500">Connection</p>

          <p
            className={`mt-1 text-xl font-semibold capitalize ${
              online ? "text-emerald-700" : "text-slate-500"
            }`}
          >
            {device.status}
          </p>

          <p className="mt-2 text-sm text-slate-600">
            {online
              ? "Device is reporting live metrics."
              : "Device is not reachable. Showing last known values."}
          </p>
        </div>

        <h2 className="text-sm font-semibold text-slate-700">Metrics</h2>

        <div className="grid grid-cols-2 gap-3">
          <StatBadge
            label="Temperature"
            value={`${device.temperature.toFixed(1)}°C`}
          />

          <StatBadge label="Humidity" value={`${device.humidity}%`} />

          <StatBadge
            label="Battery"
            value={`${device.battery}%`}
            accent={batteryAccent(device.battery)}
            subtext={
              device.battery < 20
                ? "Replace or recharge soon"
                : device.battery < 50
                  ? "Moderate level"
                  : "Healthy charge"
            }
          />
          
          <StatBadge
            label="Status"
            value={device.status}
            accent={online ? "success" : "default"}
          />
        </div>
      </section>
    </div>
  );
}
