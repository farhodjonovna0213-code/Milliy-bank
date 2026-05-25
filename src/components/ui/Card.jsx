export default function Card({ children, className = "", hover = true, ...props }) {
  return (
    <div
      className={`rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-700/60 dark:bg-slate-900/80 ${
        hover ? "card-hover" : ""
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
