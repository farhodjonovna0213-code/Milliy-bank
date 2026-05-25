export default function StatCard({ icon: Icon, label, value, subValue, trend, className = "" }) {
  const trendColor =
    trend === "up"
      ? "text-emerald-600 dark:text-emerald-400"
      : trend === "down"
        ? "text-rose-600 dark:text-rose-400"
        : "text-slate-500";

  return (
    <div
      className={`flex items-start gap-4 rounded-xl bg-slate-50/80 p-4 transition-colors duration-300 hover:bg-slate-100 dark:bg-slate-800/50 dark:hover:bg-slate-800 ${className}`}
    >
      {Icon && (
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm dark:bg-slate-700">
          <Icon className="h-5 w-5 text-brand-600 dark:text-brand-400" />
        </div>
      )}
      <div className="min-w-0 flex-1">
        <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>
        <p className="mt-0.5 truncate text-lg font-semibold text-slate-800 dark:text-slate-100">
          {value}
        </p>
        {subValue && (
          <p className={`mt-0.5 text-xs font-medium ${trendColor}`}>{subValue}</p>
        )}
      </div>
    </div>
  );
}
