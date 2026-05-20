interface StatBadgeProps {
  label: string;
  value: string;
  subtext?: string;
  accent?: "default" | "success" | "warning" | "danger";
}

const accentClasses = {
  default: "text-slate-900",
  success: "text-emerald-600",
  warning: "text-amber-600",
  danger: "text-rose-600",
};

export function StatBadge({
  label,
  value,
  subtext,
  accent = "default",
}: StatBadgeProps) {
  return (
    <div className="rounded-2xl bg-white px-4 py-3 shadow-sm ring-1 ring-slate-200">
      <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
        {label}
      </p>

      <p className={`mt-1 text-2xl font-semibold tabular-nums ${accentClasses[accent]}`}>
        {value}
      </p>
      
      {subtext && (
        <p className="mt-0.5 text-xs text-slate-400">{subtext}</p>
      )}
    </div>
  );
}
