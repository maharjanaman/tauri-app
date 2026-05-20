import { DeviceCard } from "../components/DeviceCard";
import { StatBadge } from "../components/StatBadge";
import { useDevices } from "../hooks/useDevices";

interface DashboardProps {
  onSelectDevice: (id: string) => void;
}

export function Dashboard({ onSelectDevice }: DashboardProps) {
  const { devices, summary } = useDevices();

  return (
    <div className="flex min-h-full flex-col bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white px-4 pb-4 pt-[max(1rem,env(safe-area-inset-top))]">
        <p className="text-xs font-medium uppercase tracking-widest text-cyan-600">
          IoT Monitor
        </p>

        <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">Dashboard</h1>

        <p className="mt-1 text-sm text-slate-500">
          {summary.online} of {summary.total} devices online
        </p>
      </header>

      <section className="grid grid-cols-2 gap-3 px-4 py-4">
        <StatBadge
          label="Online"
          value={`${summary.online}/${summary.total}`}
          accent="success"
        />

        <StatBadge
          label="Avg temp"
          value={`${summary.avgTemp.toFixed(1)}°C`}
        />

        <StatBadge
          label="Low battery"
          value={String(summary.lowBattery)}
          accent={summary.lowBattery > 0 ? "warning" : "default"}
          subtext="< 20%"
        />

        <StatBadge label="Devices" value={String(summary.total)} />
      </section>

      <section className="flex-1 px-4 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
        <h2 className="mb-3 text-sm font-semibold text-slate-700">All devices</h2>
        
        <ul className="flex flex-col gap-3">
          {devices.map((device) => (
            <li key={device.id}>
              <DeviceCard device={device} onSelect={onSelectDevice} />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
