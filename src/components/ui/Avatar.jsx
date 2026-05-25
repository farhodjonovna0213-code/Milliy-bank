export default function Avatar({ name, size = "md", className = "" }) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const sizes = {
    sm: "h-8 w-8 text-xs",
    md: "h-10 w-10 text-sm",
    lg: "h-14 w-14 text-lg",
    xl: "h-20 w-20 text-2xl",
  };

  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-full gradient-brand font-semibold text-white ${sizes[size]} ${className}`}
      aria-hidden
    >
      {initials}
    </div>
  );
}
