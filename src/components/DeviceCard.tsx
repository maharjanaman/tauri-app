import type { IoTDevice } from "../types/device";
import { StatusDot } from "./StatusDot";

interface DeviceCardProps {
  device: IoTDevice;
  onSelect: (id: string) => void;
}

function batteryAccent(battery: number) {
  if (battery < 20) {
    return "text-rose-600";
  }
  if (battery < 50) {
    return "text-amber-600";
  }
  return "text-slate-800";
}

export function DeviceCard({ device, onSelect }: DeviceCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(device.id)}
      className="w-full rounded-2xl bg-white p-4 text-left shadow-sm ring-1 ring-slate-200 transition active:scale-[0.98] active:bg-slate-50"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <h2 className="truncate text-base font-semibold text-slate-900">
            {device.name}
          </h2>

          <p className="mt-0.5 truncate text-sm text-slate-500">
            {device.location}
          </p>
        </div>

        <StatusDot status={device.status} showLabel />
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2">
        <div>
          <p className="text-[10px] font-medium uppercase tracking-wide text-slate-500">
            Temp
          </p>

          <p className="text-sm font-semibold tabular-nums text-slate-800">
            {device.temperature.toFixed(1)}°C
          </p>
        </div>

        <div>
          <p className="text-[10px] font-medium uppercase tracking-wide text-slate-500">
            Humidity
          </p>

          <p className="text-sm font-semibold tabular-nums text-slate-800">
            {device.humidity}%
          </p>
        </div>

        <div>
          <p className="text-[10px] font-medium uppercase tracking-wide text-slate-500">
            Battery
          </p>
          
          <p
            className={`text-sm font-semibold tabular-nums ${batteryAccent(device.battery)}`}
          >
            {device.battery}%
          </p>
        </div>
      </div>

      <p className="mt-3 text-xs text-slate-500">Last seen · {device.lastSeen}</p>
    </button>
  );
}
